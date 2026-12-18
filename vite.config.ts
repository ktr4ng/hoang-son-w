import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Đường dẫn gốc của web. Mặc định là '/', khi đưa lên GitHub Pages thì
// workflow đặt BASE_PATH=/hoang-son-w/ để ảnh, âm thanh, font vẫn đúng chỗ.
const base = process.env.BASE_PATH || '/';

// Thêm đường dẫn gốc vào các chuỗi '/assets/...' trong code khi build,
// để không phải sửa từng file ảnh trong mã nguồn.
const prefixPublicAssets = (): Plugin => ({
  name: 'prefix-public-assets',
  apply: 'build',
  enforce: 'pre',
  transform(code, id) {
    if (base === '/' || !/\/src\/.*\.(t|j)sx?$/.test(id)) return null;
    const next = code.replace(/(['"`])\/assets\//g, `$1${base}assets/`);
    return next === code ? null : { code: next, map: null };
  },
});

export default defineConfig({
  base,
  plugins: [prefixPublicAssets(), react()],
  server: {
    host: true,
    port: 5173,
    watch: {
      ignored: ['**/node_modules/**', '**/dist/**', '**/.DS_Store'],
      awaitWriteFinish: {
        stabilityThreshold: 300,
        pollInterval: 100,
      },
    },
  },
});
