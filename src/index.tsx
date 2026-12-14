import type { Model } from '@useyampi/storefront-core/model'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'

const css = fonts + theme

const FILES: Record<string, string> = { Gloock: 'gloock-400-latin', Outfit: 'outfit-100-900-latin', 'Libre Caslon Text': 'libre-caslon-text-400-latin' }

// O navegador só baixa o latin-ext quando a página usa um caractere dele, o que o português quase nunca faz.
const preload = (settings: Model['settings']) =>
  [...new Set([settings.font_heading, settings.font_body].map((stack) => FILES[String(stack ?? '').match(/^"([^"]+)"/)?.[1] ?? '']).filter(Boolean))]
    .map((file) => `</_yampi/tema/fonts/${file}.woff2>; rel=preload; as=font; type="font/woff2"; crossorigin`)
    .join(', ')

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const stream = await renderToReadableStream(<Page model={model} />)
    const link = preload(model.settings)
    return new Response(stream, { headers: { 'content-type': 'text/html; charset=utf-8', ...(link && { link }) } })
  },
} satisfies ExportedHandler
