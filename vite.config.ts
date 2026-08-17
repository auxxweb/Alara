import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

/** Ensure GitHub Pages does not run Jekyll (keeps all dist files public). */
function githubPagesPlugin() {
  return {
    name: 'github-pages-spa',
    closeBundle() {
      const dist = path.resolve(rootDir, 'dist')
      if (!fs.existsSync(dist)) return
      fs.writeFileSync(path.join(dist, '.nojekyll'), '')
      const index = path.join(dist, 'index.html')
      if (fs.existsSync(index)) {
        fs.copyFileSync(index, path.join(dist, '404.html'))
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, rootDir, '')
  // GH Actions injects VITE_* into process.env — must read that, not only .env files
  const base =
    process.env.VITE_BASE_PATH || fileEnv.VITE_BASE_PATH || '/'

  return {
    base,
    plugins: [react(), tailwindcss(), githubPagesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, './src'),
      },
    },
  }
})
