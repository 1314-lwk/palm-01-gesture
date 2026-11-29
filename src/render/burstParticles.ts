/**
 * 引爆粒子 + 文字残片（§9.4）
 *
 * - 混合方案：背景弹幕由 danmakuOverlay 做噪声阈值溶解；本类负责前景真粒子 + 20–40 片文字残片；
 * - 像素采样仅在引爆瞬间执行一次并降采样（每 4–6px 取一点），禁止每帧 getImageData；
 * - 粒子对象池化 + BufferGeometry 复用，每帧零 GC（只用预分配的 TypedArray 写入）；
 * - 风场用简易噪声偏移，不做流体模拟；
 * - 低端机 / 减弱特效：不上真粒子，只保留溶解（§9.4 末条 / §11）。
 */

import * as THREE from 'three';
import { BURST, PERF, type PerfTier } from '../config/constants';
import { PALM } from '../config/constants';

interface Fragment {
  mesh: THREE.Mesh;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  tex: THREE.CanvasTexture;
  w: number;
  h: number;
  vx: number;
  vy: number;
  vr: number;
  used: boolean;
}

const MAX_FRAGMENTS = 40;

export class BurstView {
  readonly group = new THREE.Group();
  enabled = true;

  private tier: PerfTier = 'high';
  private count = 0;
  private running = false;
  private t = 0;

  private points: THREE.Points;
  private geom: THREE.BufferGeometry;
  private mat: THREE.ShaderMaterial;
  private pos: Float32Array;
  private vel: Float32Array;
  private col: Float32Array;
  private size: Float32Array;
  private alpha: Float32Array;
  private delay: Float32Array;
  private baseSize: number;
  private dpr = 1;

  private frags: Fragment[] = [];
  private fragGroup = new THREE.Group();

  private seedCanvas: HTMLCanvasElement;
  private seedCtx: CanvasRenderingContext2D;

  constructor(camera: THREE.Camera, tier: PerfTier) {
    void camera;
    this.dpr = Math.min(window.devicePixelRatio || 1, PERF.pixelRatioCap);
    this.tier = tier;
    this.count = PERF.particleCount[tier];

    this.pos = new Float32Array(this.count * 3);
    this.vel = new Float32Array(this.count * 3);
    this.col = new Float32Array(this.count * 3);
    this.size = new Float32Array(this.count);
    this.alpha = new Float32Array(this.count);
    this.delay = new Float32Array(this.count);
    this.baseSize = 2.2;

    for (let i = 0; i < this.count; i++) {
      this.col[i * 3] = 0.55;
      this.col[i * 3 + 1] = 0.95;
      this.col[i * 3 + 2] = 1;
      this.alpha[i] = 0;
    }

    this.geom = new THREE.BufferGeometry();
    this.geom.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geom.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    this.geom.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geom.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));

    this.mat = new THREE.ShaderMaterial({
      uniforms: { uDpr: { value: this.dpr } },
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        uniform float uDpr;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uDpr;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 d = gl_PointCoord - vec2(0.5);
          float r = length(d);
          if (r > 0.5) discard;
          float a = smoothstep(0.5, 0.05, r);
          gl_FragColor = vec4(vColor, a * vAlpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });

    this.points = new THREE.Points(this.geom, this.mat);
    this.points.frustumCulled = false;
    this.points.visible = false;

    this.group.add(this.points, this.fragGroup);
    this.fragGroup.visible = false;

    this.seedCanvas = document.createElement('canvas');
    this.seedCtx = this.seedCanvas.getContext('2d', { willReadFrequently: true })!;

    this.buildFragments();
  }

  setTier(tier: PerfTier): void {
    this.tier = tier;
  }

  get isRunning(): boolean {
    return this.running;
  }

  private buildFragments(): void {
    for (let i = 0; i < MAX_FRAGMENTS; i++) {
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = 72;
      const ctx = canvas.getContext('2d')!;
      const tex = new THREE.CanvasTexture(canvas);
      tex.minFilter = THREE.LinearFilter;
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      mesh.visible = false;
      this.fragGroup.add(mesh);
      this.frags.push({ mesh, canvas, ctx, tex, w: 160, h: 36, vx: 0, vy: 0, vr: 0, used: false });
    }
  }

  /**
   * 引爆。ghost 为弹幕快照（用于像素采样取种子与颜色）。
   * 采样只在这里做一次，且降采样到 1/BURST.sampleStepPx。
   */
  explode(ghost: HTMLCanvasElement | null, texts: string[], w: number, h: number): void {
    this.running = true;
    this.t = 0;
    this.points.visible = true;
    this.fragGroup.visible = this.enabled && this.tier !== 'low';

    const useParticles = this.enabled && this.tier !== 'low';
    this.points.visible = useParticles;

    // —— 一次性降采样采样 ——
    const step = BURST.sampleStepPx;
    const sw = Math.max(1, Math.floor(w / step));
    const sh = Math.max(1, Math.floor(h / step));
    this.seedCanvas.width = sw;
    this.seedCanvas.height = sh;
    this.seedCtx.clearRect(0, 0, sw, sh);

    let pixels: Uint8ClampedArray | null = null;
    if (ghost) {
      this.seedCtx.drawImage(ghost, 0, 0, sw, sh);
      try {
        pixels = this.seedCtx.getImageData(0, 0, sw, sh).data; // 每帧禁止调用，仅此一次
      } catch {
        pixels = null;
      }
    }

    // 收集有效像素索引（临时数组，仅引爆瞬间分配一次）
    const seeds: number[] = [];
    if (pixels) {
      for (let i = 0; i < sw * sh; i++) {
        if (pixels[i * 4 + 3] > 40) seeds.push(i);
      }
    }

    const cx = w / 2;
    const cy = h * 0.52;

    for (let i = 0; i < this.count; i++) {
      let sx = cx + (Math.random() - 0.5) * w * 0.7;
      let sy = cy + (Math.random() - 0.5) * h * 0.5;
      let r = 0.55;
      let g = 0.93;
      let b = 1;

      if (seeds.length) {
        const idx = seeds[(Math.random() * seeds.length) | 0];
        sx = (idx % sw) * step + Math.random() * step;
        sy = ((idx / sw) | 0) * step + Math.random() * step;
        const pi = idx * 4;
        r = (pixels![pi] / 255) * 0.9 + 0.1;
        g = (pixels![pi + 1] / 255) * 0.6 + 0.35;
        b = 1;
      }

      this.pos[i * 3] = sx;
      this.pos[i * 3 + 1] = sy;
      this.pos[i * 3 + 2] = 0;

      const dx = sx - cx;
      const dy = sy - cy;
      const len = Math.hypot(dx, dy) || 1;
      const speed = 60 + Math.random() * 260;
      this.vel[i * 3] = (dx / len) * speed + (Math.random() - 0.5) * 40;
      this.vel[i * 3 + 1] = (dy / len) * speed - 20 - Math.random() * 70;
      this.vel[i * 3 + 2] = 0;

      this.col[i * 3] = r;
      this.col[i * 3 + 1] = g;
      this.col[i * 3 + 2] = b;

      this.size[i] = 1.2 + Math.random() * this.baseSize;
      this.delay[i] = Math.random() * 0.22;
      this.alpha[i] = 1;
    }

    (this.geom.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.geom.getAttribute('aColor') as THREE.BufferAttribute).needsUpdate = true;
    (this.geom.getAttribute('aSize') as THREE.BufferAttribute).needsUpdate = true;

    // —— 文字残片 ——
    if (this.fragGroup.visible) {
      const n = Math.min(BURST.fragmentCount[this.tier], MAX_FRAGMENTS);
      for (const f of this.frags) {
        f.used = false;
        f.mesh.visible = false;
      }
      for (let i = 0; i < n; i++) {
        const f = this.frags[i];
        const text = texts[(Math.random() * texts.length) | 0] ?? '义体适配';
        this.paintFragment(f, text);
        const sx = cx + (Math.random() - 0.5) * w * 0.62;
        const sy = h * 0.42 + (Math.random() - 0.5) * h * 0.28;
        f.mesh.position.set(sx, sy, 0);
        f.mesh.scale.set(f.w, f.h, 1);
        f.mesh.rotation.z = (Math.random() - 0.5) * 0.5;
        const angle = Math.atan2(sy - cy, sx - cx) + (Math.random() - 0.5) * 0.8;
        const sp = 70 + Math.random() * 190;
        f.vx = Math.cos(angle) * sp;
        f.vy = Math.sin(angle) * sp - 40;
        f.vr = (Math.random() - 0.5) * 1.6;
        f.used = true;
        f.mesh.visible = true;
      }
    }
  }

  private paintFragment(f: Fragment, text: string): void {
    const ctx = f.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, f.canvas.width, f.canvas.height);
    ctx.font = '600 30px ui-monospace, SFMono-Regular, Menlo, monospace';

    // 自动裁剪到画布宽度
    let t = text;
    while (ctx.measureText(t).width > f.canvas.width - 16 && t.length > 2) t = t.slice(0, -1);
    const tw = ctx.measureText(t).width;

    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(190,250,255,0.92)';
    ctx.shadowColor = 'rgba(95,240,255,0.9)';
    ctx.shadowBlur = 12;
    ctx.textBaseline = 'middle';
    ctx.fillText(t, 8, f.canvas.height / 2);

    // 长条底衬，读起来像一块碎片
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(95,240,255,0.08)';
    ctx.fillRect(0, 8, Math.min(f.canvas.width, tw + 24), f.canvas.height - 16);

    f.w = Math.min(180, Math.max(60, (tw + 24) / 2));
    f.h = (f.w * f.canvas.height) / f.canvas.width;
    f.tex.needsUpdate = true;
  }

  update(dtMs: number): void {
    if (!this.running) return;
    this.t += dtMs;
    const life = PALM.particleLifeMs;
    const p = Math.min(1, this.t / life);

    if (this.points.visible) {
      const dt = Math.min(48, dtMs) / 1000;
      const wind = Math.sin(this.t * 0.0016) * 26;
      for (let i = 0; i < this.count; i++) {
        const k = this.t / life - this.delay[i];
        if (k <= 0) {
          this.alpha[i] = 0;
          continue;
        }
        const ni = i * 3;
        // 简易噪声风场：不做流体模拟
        this.vel[ni] += Math.sin(this.t * 0.002 + i * 0.37) * wind * dt;
        this.vel[ni + 1] += 12 * dt;
        this.vel[ni + 2] = 0;
        this.vel[ni] *= 0.988;
        this.vel[ni + 1] *= 0.988;
        this.pos[ni] += this.vel[ni] * dt;
        this.pos[ni + 1] += this.vel[ni + 1] * dt;
        const fade = 1 - Math.min(1, k / 0.86);
        this.alpha[i] = fade * fade;
      }
      (this.geom.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (this.geom.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;
    }

    if (this.fragGroup.visible) {
      const dt = Math.min(48, dtMs) / 1000;
      for (const f of this.frags) {
        if (!f.used) continue;
        f.mesh.position.x += f.vx * dt;
        f.mesh.position.y += f.vy * dt;
        f.vy += 30 * dt;
        f.vx *= 0.985;
        f.vy *= 0.99;
        f.mesh.rotation.z += f.vr * dt;
        const mat = f.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.max(0, 1 - p * 1.15);
        if (p >= 0.999) f.mesh.visible = false;
      }
    }

    if (p >= 1) this.stop();
  }

  stop(): void {
    this.running = false;
    this.points.visible = false;
    this.fragGroup.visible = false;
    for (const f of this.frags) {
      f.used = false;
      f.mesh.visible = false;
    }
  }

  reset(): void {
    this.stop();
    this.t = 0;
  }
}
