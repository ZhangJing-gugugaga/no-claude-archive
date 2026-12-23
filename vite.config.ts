import react from '@vitejs/plugin-react'
import { createServer, defineConfig, type Plugin } from 'vite'

function illustratedArchive(): Plugin {
  return {
    name: 'illustrated-archive',
    async transformIndexHtml(html, ctx) {
      // Keep the production layout intact even if a cached page outlives its asset bundle.
      if (ctx.bundle) {
        const bundle = ctx.bundle
        html = html.replace(/<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/g, (link, path) => {
          const css = bundle[path]
          return css?.type === 'asset' ? `<style>${css.source}</style>` : link
        })
      }
      const server = ctx.server ?? await createServer({
        configFile: false,
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true },
      })
      try {
        const { render } = await server.ssrLoadModule('/src/entry-static.tsx')
        return html.replace('<!--illustrated-archive-->', () => render())
      } finally {
        if (!ctx.server) await server.close()
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), illustratedArchive()],
})
