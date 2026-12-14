import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import { RailButtons } from '../../src/rail'
import { Hint, SectionHead, productHref, tone, type Props, type Settings } from '../../src/shared'

type Quote = { key: string; rating: number; text: string; name: string; detail: string | null; href: string | null }

const EXAMPLES: Quote[] = [1, 2, 3].map((index) => ({
  key: `exemplo-${index}`,
  rating: 5,
  text: 'O depoimento de quem comprou aparece aqui, com a nota que deu ao produto.',
  name: 'Nome do cliente',
  detail: 'Produto comprado',
  href: null,
}))

export default function Testimonials({ settings, preview }: Props) {
  const quotes: Quote[] = [
    ...settings.quotes.filter((quote: Settings) => quote.text).map((quote: Settings, index: number) => ({ key: `q${index}`, rating: Number(quote.rating) || 0, text: quote.text, name: quote.name ?? '', detail: quote.detail, href: null })),
    ...(settings.reviews as ReviewValue[]).map((review) => ({
      key: `r${review.id}`,
      rating: review.rating,
      text: review.message,
      name: review.name,
      detail: review.product?.name ?? null,
      href: review.product ? productHref(review.product.slug) : null,
    })),
  ]
  const shown = quotes.length || !preview ? quotes : EXAMPLES
  if (!shown.length) return null

  return (
    <section className="section testimonials" data-tone={tone(settings) ? '' : undefined} style={tone(settings)}>
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} align={settings.layout === 'rail' ? undefined : 'center'}>
        {settings.layout === 'rail' && <RailButtons />}
      </SectionHead>
      <ul className={settings.layout === 'rail' ? 'quotes rail' : 'quotes'}>
        {shown.map((quote) => (
          <li key={quote.key} className="quote">
            {quote.rating > 0 && <Rating value={quote.rating} />}
            <blockquote>{quote.text}</blockquote>
            <p className="byline">
              <strong>{quote.name}</strong>
              {quote.detail && (quote.href ? <a href={quote.href}>{quote.detail}</a> : <span>{quote.detail}</span>)}
            </p>
          </li>
        ))}
      </ul>
      {preview && !quotes.length && <Hint>Escolha avaliações da loja ou escreva depoimentos que chegaram por outros canais.</Hint>}
    </section>
  )
}
