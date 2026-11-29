import { defineConfig } from 'vite';

// 手机端真机调试需要局域网可访问；摄像头要求安全上下文（localhost 或 HTTPS）。
// 真机通过 http://<内网IP>:5173 访问时浏览器会拒绝摄像头，请用 `npm run dev -- --host`
// 配合手机端 HTTPS 隧道（如 cloudflared / ngrok），详见 IMPLEMENTATION_NOTES.md。
export default defineConfig({
  base: './',
  server: {
    host: true,
    port: 5173,
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
  },
});
