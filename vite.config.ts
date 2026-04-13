import { defineConfig } from 'vite'
import solidPlugin from 'vite-plugin-solid'

export default defineConfig({
  plugins: [solidPlugin()],
  base: '/swiftcalc-solid/',
  server: { port: 1420 },
  build: { target: 'esnext' },
})
