import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

const rootDir = resolve(fileURLToPath(new URL('.', import.meta.url)))

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      rollupOptions: {
        input: {
          index: resolve(rootDir, 'src/main/index.ts')
        }
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      rollupOptions: {
        input: {
          index: resolve(rootDir, 'src/preload/index.ts')
        }
      }
    }
  },
  renderer: {
    root: resolve(rootDir, 'src/renderer'),
    resolve: {
      alias: {
        '@shared': resolve(rootDir, 'src/shared')
      }
    },
    plugins: [react()]
  }
})
