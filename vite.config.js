import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import NodePolyfillPlugin from 'node-polyfill-webpack-plugin'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    // 添加Node.js polyfill支持
    {
      name: 'node-polyfill',
      configureWebpack() {
        return {
          plugins: [new NodePolyfillPlugin()],
          resolve: {
            fallback: {
              crypto: require.resolve('crypto-browserify'),
              stream: require.resolve('stream-browserify'),
              buffer: require.resolve('buffer/'),
            },
          },
        }
      },
    },
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      '/api': {  // 代理前缀：/api
        target: 'http://localhost:7001',  // 目标后端地址
        changeOrigin: true,              // 改变源（重要！）
        rewrite: (path) => path.replace(/^\/api/, ''), // 去掉 /api 前缀
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
})