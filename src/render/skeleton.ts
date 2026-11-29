/**
 * 全息义肢骨架（§9.1）
 *
 * - 21 关节点：InstancedMesh，半径按掌心尺寸归一化；六边形节点 + 脉冲光环；
 * - 15 条骨骼：发光线 + 沿骨流动扫描纹理（顶点着色器里算，不加后处理）；
 * - 手掌：掌心多边形半透明填充 + 扫描线扫过一次；
 * - 平滑：检测 15–20fps、渲染 60fps，关节位置指数平滑（α=0.35，按帧时长换算）；
 * - 左右手按掌心 x 排序命名，不按检测顺序。
 *
 * 渲染层只读状态（§4）：本类不 emit 任何流程事件。
 */

import * as THREE from 'three';
import { HAND, PERF, SKELETON, SMOOTH_ALPHA } from '../config/constants';
import type { HandFrame } from '../core/normalizer';
import type { StateId } from '../core/eventBus';

const HAND_BONES = HAND.bones as unknown as [number, number][];
const PALM_POLY = HAND.palmPolygon as unknown as number[];

const MAX_HANDS = 2;
const JOINTS = 21;
const BONES = 15;
const V_PER_BONE = 2;

const NODE_COLOR = new THREE.Color(0x8ff6ff);
const CORE_COLOR = new THREE.Color(0xdffdff);

/** 节点点亮顺序：从腕部向外（先腕、再掌根、再指尖）。 */
const TEMPLATE_DIST = [
  0, 0.55, 1.15, 1.55, 1.8, 0.62, 1.2, 1.6, 1.85, 0.66, 1.25, 1.65, 1.9, 0.7, 1.28, 1.68, 1.92, 0.74, 1.3, 1.68, 1.9,
];
const REVEAL_ORDER = TEMPLATE_DIST.map((d, i) => ({ i, d }))
  .sort((a, b) => a.d - b.d)
  .map((o) => o.i);
/** 关节索引 → 点亮名次（0 最早），避免每帧 indexOf。 */
const REVEAL_RANK = new Uint8Array(JOINTS);
REVEAL_ORDER.forEach((jointIdx, rank) => {
  REVEAL_RANK[jointIdx] = rank;
});

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();

function hexGeometry(): THREE.BufferGeometry {
  const g = new THREE.CircleGeometry(1, 6);
  g.rotateZ(Math.PI / 6);
  return g;
}

function ringGeometry(): THREE.BufferGeometry {
  const g = new THREE.RingGeometry(0.74, 1, 26);
  g.rotateZ(Math.PI / 26);
  return g;
}

export class SkeletonView {
  readonly group = new THREE.Group();

  private nodeMesh: THREE.InstancedMesh;
  private haloMesh: THREE.InstancedMesh;
  private boneGeom: THREE.BufferGeometry;
  private boneMat: THREE.ShaderMaterial;
  private boneMesh: THREE.LineSegments;
  private palmGeom: THREE.BufferGeometry;
  private palmMesh: THREE.Mesh;
  private outlineGeom: THREE.BufferGeometry;
  private outlineMesh: THREE.LineSegments;
  private scanMesh: THREE.Mesh;
  private scanTex: THREE.Texture;

  private nodeMat: THREE.MeshBasicMaterial;
  private haloMat: THREE.MeshBasicMaterial;
  private palmMat: THREE.MeshBasicMaterial;

  /** 平滑后的关节坐标（2 手 × 21 × 2） */
  private smooth = new Float32Array(MAX_HANDS * JOINTS * 2);
  /** 检测帧写入的目标坐标 */
  private target = new Float32Array(MAX_HANDS * JOINTS * 2);
  private inited = new Uint8Array(MAX_HANDS);
  /** 当前手是否在位（用于冻结最后位置 + 平滑失效） */
  private alive = [false, false];
  private handAlpha = [0, 0];
  private palmPx = [0.02, 0.02];

  private boneFlow: Float32Array;
  private boneAlpha: Float32Array;

  private width = 375;
  private height = 812;
  private state: StateId = 'IDLE';
  private progress = 0;
  private time = 0;
  private globalAlpha = 1;

  constructor(camera: THREE.Camera) {
    this.group.visible = true;

    // —— 节点 ——
    this.nodeMat = new THREE.MeshBasicMaterial({
      color: CORE_COLOR,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });
    this.nodeMesh = new THREE.InstancedMesh(hexGeometry(), this.nodeMat, MAX_HANDS * JOINTS);
    this.nodeMesh.frustumCulled = false;
    this.nodeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    this.haloMat = new THREE.MeshBasicMaterial({
      color: NODE_COLOR,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });
    this.haloMesh = new THREE.InstancedMesh(ringGeometry(), this.haloMat, MAX_HANDS * JOINTS);
    this.haloMesh.frustumCulled = false;
    this.haloMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    // —— 骨骼 ——
    this.boneGeom = new THREE.BufferGeometry();
    const vCount = MAX_HANDS * BONES * V_PER_BONE;
    const pos = new Float32Array(vCount * 3);
    this.boneFlow = new Float32Array(vCount);
    this.boneAlpha = new Float32Array(vCount);
    for (let h = 0; h < MAX_HANDS; h++) {
      for (let b = 0; b < BONES; b++) {
        const base = (h * BONES + b) * V_PER_BONE;
        this.boneFlow[base] = 0;
        this.boneFlow[base + 1] = 1;
      }
    }
    this.boneGeom.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.boneGeom.setAttribute('aFlow', new THREE.BufferAttribute(this.boneFlow, 1));
    this.boneGeom.setAttribute('aAlpha', new THREE.BufferAttribute(this.boneAlpha, 1).setUsage(THREE.DynamicDrawUsage));

    this.boneMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0x5fe8ff) },
        uAlpha: { value: 0.9 },
      },
      vertexShader: /* glsl */ `
        attribute float aFlow;
        attribute float aAlpha;
        varying float vFlow;
        varying float vAlpha;
        void main() {
          vFlow = aFlow;
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uTime;
        uniform float uAlpha;
        varying float vFlow;
        varying float vAlpha;
        void main() {
          float w = fract(vFlow - uTime * 0.85);
          float pulse = smoothstep(0.0, 0.05, w) * (1.0 - smoothstep(0.08, 0.30, w));
          vec3 col = uColor * (0.55 + 2.4 * pulse);
          float a = uAlpha * vAlpha * (0.40 + 1.1 * pulse);
          if (a < 0.004) discard;
          gl_FragColor = vec4(col, a);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });
    this.boneMesh = new THREE.LineSegments(this.boneGeom, this.boneMat);
    this.boneMesh.frustumCulled = false;

    // —— 手掌填充 ——
    this.palmGeom = new THREE.BufferGeometry();
    const pv = new Float32Array(MAX_HANDS * 6 * 3);
    const idx: number[] = [];
    for (let h = 0; h < MAX_HANDS; h++) {
      const o = h * 6;
      idx.push(o, o + 1, o + 2, o, o + 2, o + 3, o, o + 3, o + 4, o, o + 4, o + 5);
    }
    this.palmGeom.setAttribute('position', new THREE.BufferAttribute(pv, 3).setUsage(THREE.DynamicDrawUsage));
    this.palmGeom.setIndex(idx);
    this.palmMat = new THREE.MeshBasicMaterial({
      color: 0x2ea8c8,
      transparent: true,
      opacity: 0.13,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.palmMesh = new THREE.Mesh(this.palmGeom, this.palmMat);
    this.palmMesh.frustumCulled = false;

    // —— 手掌轮廓 ——
    this.outlineGeom = new THREE.BufferGeometry();
    this.outlineGeom.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(MAX_HANDS * 6 * 2 * 3), 3).setUsage(THREE.DynamicDrawUsage),
    );
    this.outlineMesh = new THREE.LineSegments(
      this.outlineGeom,
      new THREE.LineBasicMaterial({
        color: 0x7ff0ff,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
      }),
    );
    this.outlineMesh.frustumCulled = false;

    // —— 扫描线 ——
    this.scanTex = makeSoftGradient();
    this.scanMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: this.scanTex,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
      }),
    );
    this.scanMesh.frustumCulled = false;
    this.scanMesh.visible = false;

    this.group.add(this.palmMesh, this.outlineMesh, this.boneMesh, this.nodeMesh, this.haloMesh, this.scanMesh);
    this.group.position.set(0, 0, 0);
    void camera;
  }

  resize(w: number, h: number): void {
    this.width = w;
    this.height = h;
    // 关节坐标已是像素空间，无需整体缩放
  }

  setState(state: StateId): void {
    if (this.state === state) return;
    this.state = state;
  }

  setProgress(p: number): void {
    this.progress = p;
  }

  /** 每个检测帧写入目标位置（插值在 update 里按渲染帧做，§9.1）。 */
  setHands(frames: HandFrame[]): void {
    // 左右手按掌心 x 排序命名，不按检测顺序（§9.1），保证槽位稳定不跳
    const sorted = frames.slice(0, MAX_HANDS).sort((a, b) => a.centerX - b.centerX);
    for (let h = 0; h < MAX_HANDS; h++) {
      const f = sorted[h];
      if (!f) {
        this.alive[h] = false;
        continue;
      }
      this.alive[h] = true;
      for (let j = 0; j < JOINTS; j++) {
        const k = (h * JOINTS + j) * 2;
        this.target[k] = f.joints[j].x * this.width;
        this.target[k + 1] = f.joints[j].y * this.height;
        if (!this.inited[h]) {
          this.smooth[k] = this.target[k];
          this.smooth[k + 1] = this.target[k + 1];
        }
      }
      if (!this.inited[h]) this.inited[h] = 1;
      this.palmPx[h] = Math.max(4, f.palmSize * this.height);
    }
  }

  /** 渲染帧调用。dtMs 为帧时长。 */
  update(dtMs: number): void {
    this.time += dtMs / 1000;

    // 平滑系数：把「每检测帧 α」换算成任意帧长的等效 α（§9.1 α=0.35）
    const perDetect = 1000 / PERF.detectFps;
    const k = 1 - Math.pow(1 - SMOOTH_ALPHA, Math.min(4, Math.max(0.0001, dtMs) / perDetect));

    // 关节位置指数平滑；手丢失时冻结最后位置（§7.3 手出框）
    for (let h = 0; h < MAX_HANDS; h++) {
      if (!this.alive[h]) continue;
      for (let i = h * JOINTS * 2; i < (h + 1) * JOINTS * 2; i++) {
        this.smooth[i] += (this.target[i] - this.smooth[i]) * k;
      }
    }

    // 全局透明度：BURST 压暗、REPORT/EXIT 淡出
    let target = 1;
    if (this.state === 'BURST') target = 0.42;
    if (this.state === 'VOID') target = 0.55;
    if (this.state === 'REPORT') target = 0.18;
    if (this.state === 'EXIT') target = 0;
    this.globalAlpha += (target - this.globalAlpha) * Math.min(1, dtMs / 180);

    // 松手后平滑淡出（§7.3 禁止突然消失）
    const fadeSpeed = dtMs / SKELETON.revealFadeMs;
    for (let h = 0; h < MAX_HANDS; h++) {
      const aim = this.alive[h] ? 1 : 0;
      if (this.handAlpha[h] < aim) this.handAlpha[h] = Math.min(aim, this.handAlpha[h] + fadeSpeed * 2.4);
      else this.handAlpha[h] = Math.max(aim, this.handAlpha[h] - fadeSpeed);
    }

    // 呼吸量与点亮进度
    const breathe = 0.5 + 0.5 * Math.sin((this.time * 1000 * 2 * Math.PI) / SKELETON.breathePeriodMs);
    const litCount = this.state === 'SCAN' ? Math.floor(this.progress * JOINTS) + 1 : JOINTS;
    const pulse = 1 + 0.06 * breathe;

    let visibleHands = 0;

    for (let h = 0; h < MAX_HANDS; h++) {
      const alpha = this.handAlpha[h] * this.globalAlpha;
      if (alpha <= 0.001) {
        // 整只手隐藏：把所有实例缩到 0
        for (let j = 0; j < JOINTS; j++) {
          _m.makeScale(0, 0, 0);
          this.nodeMesh.setMatrixAt(h * JOINTS + j, _m);
          this.haloMesh.setMatrixAt(h * JOINTS + j, _m);
        }
        continue;
      }
      visibleHands++;

      const palmPx = this.palmPx[h];
      const nodeR = Math.min(
        SKELETON.jointRadiusPx.max,
        Math.max(SKELETON.jointRadiusPx.min, palmPx * SKELETON.jointRadiusRatio),
      );

      // 节点
      for (let j = 0; j < JOINTS; j++) {
        const k2 = (h * JOINTS + j) * 2;
        const x = this.smooth[k2];
        const y = this.smooth[k2 + 1];
        const rank = REVEAL_RANK[j];
        const lit = rank < litCount;
        const r = lit ? nodeR * pulse : nodeR * 0.6;
        _p.set(x, y, 0);
        _s.set(r, r, 1);
        _m.compose(_p, _q, _s);
        this.nodeMesh.setMatrixAt(h * JOINTS + j, _m);

        const haloR = lit ? r * SKELETON.pulseRingScale * (0.8 + 0.35 * breathe) : 0.0001;
        _s.set(haloR, haloR, 1);
        _m.compose(_p, _q, _s);
        this.haloMesh.setMatrixAt(h * JOINTS + j, _m);
      }

      // 骨骼
      const posAttr = this.boneGeom.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let b = 0; b < BONES; b++) {
        const [a, c] = HAND_BONES[b];
        const vi = (h * BONES + b) * V_PER_BONE;
        const ka = (h * JOINTS + a) * 2;
        const kc = (h * JOINTS + c) * 2;
        arr[vi * 3] = this.smooth[ka];
        arr[vi * 3 + 1] = this.smooth[ka + 1];
        arr[vi * 3 + 2] = 0;
        arr[vi * 3 + 3] = this.smooth[kc];
        arr[vi * 3 + 4] = this.smooth[kc + 1];
        arr[vi * 3 + 5] = 0;
        this.boneAlpha[vi] = alpha;
        this.boneAlpha[vi + 1] = alpha;
      }
      (this.boneGeom.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;

      // 手掌多边形
      const palmAttr = this.palmGeom.getAttribute('position') as THREE.BufferAttribute;
      const pa = palmAttr.array as Float32Array;
      for (let i = 0; i < 6; i++) {
        const j = PALM_POLY[i];
        const kk = (h * JOINTS + j) * 2;
        pa[(h * 6 + i) * 3] = this.smooth[kk];
        pa[(h * 6 + i) * 3 + 1] = this.smooth[kk + 1];
        pa[(h * 6 + i) * 3 + 2] = 0;
      }
      palmAttr.needsUpdate = true;

      // 手掌轮廓
      const outAttr = this.outlineGeom.getAttribute('position') as THREE.BufferAttribute;
      const oa = outAttr.array as Float32Array;
      for (let i = 0; i < 6; i++) {
        const j0 = PALM_POLY[i];
        const j1 = PALM_POLY[(i + 1) % 6];
        const k0 = (h * JOINTS + j0) * 2;
        const k1 = (h * JOINTS + j1) * 2;
        const o = (h * 6 + i) * 6;
        oa[o] = this.smooth[k0];
        oa[o + 1] = this.smooth[k0 + 1];
        oa[o + 2] = 0;
        oa[o + 3] = this.smooth[k1];
        oa[o + 4] = this.smooth[k1 + 1];
        oa[o + 5] = 0;
      }
      outAttr.needsUpdate = true;
    }

    (this.boneGeom.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    this.nodeMesh.instanceMatrix.needsUpdate = true;
    this.haloMesh.instanceMatrix.needsUpdate = true;

    // 材质透明度
    const a0 = Math.max(this.handAlpha[0], this.handAlpha[1]) * this.globalAlpha;
    this.nodeMat.opacity = 0.92 * a0;
    this.haloMat.opacity = 0.2 * a0 * (0.6 + 0.6 * breathe);
    this.palmMat.opacity = 0.14 * a0;
    this.boneMat.uniforms.uTime.value = this.time;
    this.boneMat.uniforms.uAlpha.value = 0.85 * a0;
    (this.outlineMesh.material as THREE.LineBasicMaterial).opacity = 0.5 * a0;

    // 扫描线：SCAN 期间自上而下扫过手掌包围盒，每 scanLineMs 一次
    if (this.state === 'SCAN' && visibleHands > 0) {
      const t = (this.time * 1000) % SKELETON.scanLineMs;
      const k2 = t / SKELETON.scanLineMs;
      let minY = 1e9;
      let maxY = -1e9;
      let minX = 1e9;
      let maxX = -1e9;
      for (let j = 0; j < JOINTS; j++) {
        const y = this.smooth[j * 2 + 1];
        const x = this.smooth[j * 2];
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
      const pad = 26;
      this.scanMesh.visible = true;
      this.scanMesh.position.set((minX + maxX) / 2, minY - pad + (maxY - minY + pad * 2) * k2, 0);
      this.scanMesh.scale.set(maxX - minX + pad * 2, 22, 1);
      (this.scanMesh.material as THREE.MeshBasicMaterial).opacity = 0.7 * a0 * Math.sin(k2 * Math.PI);
    } else {
      this.scanMesh.visible = false;
    }

    if (this.state === 'BURST') {
      // 引爆期间骨架整体压暗并轻微抖动（表现层，由 fx 的 shake 统一驱动）
      this.group.position.x = 0;
    }
  }

  dispose(): void {
    this.scanTex.dispose();
    this.group.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
    });
  }
}

function makeSoftGradient(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, 'rgba(120,240,255,0)');
  g.addColorStop(0.5, 'rgba(190,255,255,0.95)');
  g.addColorStop(1, 'rgba(120,240,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 8, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  return tex;
}
