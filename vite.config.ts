import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

/** Ensure GitHub Pages SPA routing + correct absolute URLs in public SEO files. */
function githubPagesPlugin(siteUrl: string) {
  const origin = siteUrl.replace(/\/$/, '') || 'https://auxxweb.github.io'

  return {
    name: 'github-pages-spa',
    closeBundle() {
      const dist = path.resolve(rootDir, 'dist')
      if (!fs.existsSync(dist)) return

      fs.writeFileSync(path.join(dist, '.nojekyll'), '')

      const index = path.join(dist, 'index.html')
      if (fs.existsSync(index)) {
        // Custom 404 serves the SPA so /about, /contact, etc. work on GitHub Pages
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
  // GH Actions injects VITE_* into process.env — must read that, not only .env files
  const base = process.env.VITE_BASE_PATH || fileEnv.VITE_BASE_PATH || '/'
  const siteUrl =
    process.env.VITE_SITE_URL ||
    fileEnv.VITE_SITE_URL ||
    'https://auxxweb.github.io'

  return {
    base,
    plugins: [react(), tailwindcss(), githubPagesPlugin(siteUrl)],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, './src'),
      },
    },
  }
})
