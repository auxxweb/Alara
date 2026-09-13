import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
// @ts-expect-error plain JS SEO build helper (no .d.ts)
import { generateSeoArtifacts } from './scripts/seo-artifacts.mjs'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

function siteOriginPlugin(siteUrl: string): Plugin {
  const origin = siteUrl.replace(/\/$/, '') || 'https://alarasalon.com'
  return {
    name: 'alara-site-origin',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_ORIGIN%', origin)
    },
  }
}

/** GitHub Pages SPA: CNAME, robots, full sitemap, per-route HTML shells (HTTP 200). */
function githubPagesSeoPlugin(siteUrl: string, customDomain?: string): Plugin {
  const origin = siteUrl.replace(/\/$/, '') || 'https://alarasalon.com'

  return {
    name: 'github-pages-seo',
    closeBundle() {
      const dist = path.resolve(rootDir, 'dist')
      if (!fs.existsSync(dist)) return
      const result = generateSeoArtifacts({
        distDir: dist,
        origin,
        customDomain,
      })
      console.log(
        `[seo] Wrote ${result.sitemapCount} sitemap URLs and prerendered route shells`,
      )
    },
  }
}

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, rootDir, '')
  const base = process.env.VITE_BASE_PATH || fileEnv.VITE_BASE_PATH || '/'
  const siteUrl =
    process.env.VITE_SITE_URL ||
    fileEnv.VITE_SITE_URL ||
    'https://alarasalon.com'
  const customDomainRaw =
    process.env.VITE_CUSTOM_DOMAIN ?? fileEnv.VITE_CUSTOM_DOMAIN
  const customDomain =
    customDomainRaw === undefined
      ? 'alarasalon.com'
      : customDomainRaw.trim() || undefined

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      siteOriginPlugin(siteUrl),
      githubPagesSeoPlugin(siteUrl, customDomain),
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, './src'),
      },
    },
    build: {
      cssCodeSplit: true,
      modulePreload: { polyfill: true },
      chunkSizeWarningLimit: 900,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/gsap')) return 'gsap'
            if (id.includes('node_modules/framer-motion')) return 'motion'
            if (id.includes('node_modules/lenis')) return 'lenis'
            return undefined
          },
        },
      },
    },
  }
})
