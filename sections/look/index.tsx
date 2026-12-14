import { fill } from '@useyampi/store-components/lib/labels'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Hint, Picture, SectionHead, exampleBanner, productHref, tone, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

const LABELS = { spot: 'Ver {name}', list: 'Peças da foto', see: 'Ver produto' }

export default function Look({ id, settings, preview }: Props) {
  const banner = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  const spots: Settings[] = settings.spots.filter((spot: Settings) => spot.product)
  if (!banner || (!spots.length && !preview)) return null
  const shown = spots.length ? spots : settings.spots

  return (
    <section className="section look" data-flip={settings.flip || undefined} data-tone={tone(settings) ? '' : undefined} style={tone(settings)}>
      <div className="look-media">
        {/* Só a arte do computador: os pontos ficam onde o lojista os pôs, em qualquer tela. */}
        <Picture banner={banner} sizes="(min-width: 900px) 58vw, 100vw" alt="" mobile={false} />
        {shown.map((spot, index) => {
          const product = spot.product as CardProduct | null
          const position = { left: `${spot.x}%`, top: `${spot.y}%`, anchorName: `--${id}-${index}` } as CSSProperties
          if (!product) return <span key={index} className="spot" style={position} aria-hidden="true" />

          return (
            <div key={index}>
              <button className="spot" style={position} popoverTarget={`${id}-${index}`} aria-label={fill(LABELS.spot, { name: product.name })}>
                <span>{index + 1}</span>
              </button>
              <div id={`${id}-${index}`} popover="auto" className="spot-card" style={{ positionAnchor: `--${id}-${index}` } as CSSProperties}>
                <a href={productHref(product.slug)}>
                  <span className="spot-media">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="96px" />}</span>
                  <span className="spot-name">{product.name}</span>
                </a>
                <Price prices={product.prices.data} />
              </div>
            </div>
          )
        })}
      </div>
      <div className="look-body">
        <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} />
        {spots.length > 0 && (
          <ol className="look-list" aria-label={LABELS.list}>
            {spots.map((spot, index) => {
              const product = spot.product as CardProduct
              return (
                <li key={index}>
                  <a href={productHref(product.slug)}>
                    <span className="look-thumb">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="72px" />}</span>
                    <span className="look-name">{product.name}</span>
                    <Price prices={product.prices.data} />
                    <Icon name="arrow" />
                  </a>
                </li>
              )
            })}
          </ol>
        )}
        {preview && !spots.length && <Hint>Escolha a foto, os produtos e onde cada ponto fica sobre ela.</Hint>}
      </div>
    </section>
  )
}
