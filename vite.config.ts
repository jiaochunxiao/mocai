import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 开发时 /api 代理到本地发布代理（server/index.mjs，默认 8787）
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
        // 代理未启动时不至于让页面报 500，前端会自己降级处理
        configure: (proxy) => {
          proxy.on('error', () => {})
        },
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 1500,
  },
})
