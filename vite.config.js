import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

export default defineConfig({
  // On Vercel, vercel/server.js runs the worker instead.
  plugins: [vue(), tailwindcss(), process.env.HOST_TARGET !== 'vercel' && cloudflare()],
})
