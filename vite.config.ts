import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

function siteOriginPlugin(siteUrl: string): Plugin {
  const origin = siteUrl.replace(/\/$/, '') || 'https://www.alarasalon.com'
  return {
    name: 'alara-site-origin',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_ORIGIN%', origin)
    },
  }
}

/** Ensure GitHub Pages SPA routing + correct absolute URLs in public SEO files. */
function githubPagesPlugin(siteUrl: string, customDomain?: string): Plugin {
  const origin = siteUrl.replace(/\/$/, '') || 'https://www.alarasalon.com'

  return {
    name: 'github-pages-spa',
    closeBundle() {
      const dist = path.resolve(rootDir, 'dist')
      if (!fs.existsSync(dist)) return

      fs.writeFileSync(path.join(dist, '.nojekyll'), '')

      if (customDomain) {
        fs.writeFileSync(path.join(dist, 'CNAME'), `${customDomain}\n`)
      }

      const index = path.join(dist, 'index.html')
      if (fs.existsSync(index)) {
        fs.copyFileSync(index, path.join(dist, '404.html'))
      }

      const robotsPath = path.join(dist, 'robots.txt')
      if (fs.existsSync(robotsPath)) {
        fs.writeFileSync(
          robotsPath,
          `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
        )
      }

      const routes = [
        '/',
        '/about',
        '/services',
        '/bridal',
        '/offers',
        '/why-choose-us',
        '/before-after',
        '/gallery',
        '/testimonials',
        '/team',
        '/careers',
        '/blog',
        '/faq',
        '/contact',
        '/privacy-policy',
        '/terms',
        '/cancellation-policy',
      ]
      const urls = routes
        .map((route) => {
          const loc = route === '/' ? `${origin}/` : `${origin}${route}`
          const priority =
            route === '/'
              ? '1.0'
              : ['/services', '/bridal', '/offers'].includes(route)
                ? '0.9'
                : ['/about', '/contact'].includes(route)
                  ? '0.8'
                  : route.includes('policy') || route === '/terms'
                    ? '0.3'
                    : '0.7'
          const changefreq =
            route === '/' ||
            ['/services', '/bridal', '/offers', '/gallery', '/blog'].includes(
              route,
            )
              ? 'weekly'
              : route.includes('policy') || route === '/terms'
                ? 'yearly'
                : 'monthly'
          return `  <url><loc>${loc}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
        })
        .join('\n')
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, rootDir, '')
  // Custom domain (alarasalon.com) requires absolute root base
  const base = process.env.VITE_BASE_PATH || fileEnv.VITE_BASE_PATH || '/'
  const siteUrl =
    process.env.VITE_SITE_URL ||
    fileEnv.VITE_SITE_URL ||
    'https://www.alarasalon.com'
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
      githubPagesPlugin(siteUrl, customDomain),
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
