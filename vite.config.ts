import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Pré-carrega a Space Grotesk do texto (400) e dos títulos (600 usa o arquivo Bold, 700).
// Sem isso o navegador só descobre a fonte depois de ler o CSS, e o título do hero
// aparece um instante com a fonte do sistema e "pula" quando ela chega.
// Os nomes têm hash no build, por isso o link é montado aqui e não escrito no index.html.
function preloadFontes(): Plugin {
  let base = '/'
  return {
    name: 'preload-fontes',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((arquivo) => /SpaceGrotesk-(Regular|Bold)-[\w-]+\.woff2$/.test(arquivo))
          .map((arquivo) => ({
            tag: 'link',
            attrs: { rel: 'preload', href: base + arquivo, as: 'font', type: 'font/woff2', crossorigin: '' },
            injectTo: 'head' as const,
          }))
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFontes()],
})
