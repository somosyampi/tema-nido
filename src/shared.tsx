import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { Icon } from './icons'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const CARD_SIZES = '(min-width: 1200px) 300px, (min-width: 700px) 30vw, 46vw'
export const CARD_LABELS = { add: 'Adicionar {name} ao carrinho' }

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export const lines = (text: string | null) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)

export const productHref = (slug: string) => `/${slug}/p`

export const tone = (settings: Settings) =>
  settings.background_color || settings.text_color
    ? ({ '--tone-background': settings.background_color ?? undefined, '--tone-text': settings.text_color ?? undefined } as CSSProperties)
    : undefined

export function Title({ text, as: Tag = 'h2' }: { text: string | null; as?: 'h1' | 'h2' }) {
  const rows = lines(text)
  if (!rows.length) return null

  return (
    <Tag>
      {rows.map((row, index) => (
        <span key={index}>{row}</span>
      ))}
    </Tag>
  )
}

export function Action({ label, link, storeUrl, kind = 'primary' }: { label: string | null; link: string | null; storeUrl: string; kind?: 'primary' | 'secondary' | 'link' }) {
  if (!label) return null
  const href = toRoute(link || '/', storeUrl)

  return kind === 'link' ? (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow" />
    </Link>
  ) : (
    <Link href={href} className={kind === 'secondary' ? 'button button-secondary' : 'button'}>
      {label}
    </Link>
  )
}

type Head = { eyebrow?: string | null; title?: string | null; text?: string | null; more?: { label: string; href: string } | null; align?: string; children?: ReactNode }

export function SectionHead({ eyebrow, title, text, more, align, children }: Head) {
  const written = eyebrow || title || text
  if (!written && !more && !children) return null

  return (
    <header className="head" data-align={align}>
      {written && (
        <div className="head-text">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <Title text={title ?? null} />
          {text && <p className="lead">{text}</p>}
        </div>
      )}
      {more && (
        <a className="more" href={more.href}>
          {more.label}
          <Icon name="arrow" />
        </a>
      )}
      {children}
    </header>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile' = 'desktop', fallback = PORTRAIT) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; sizes: string; priority?: boolean; className?: string; alt?: string; mobile?: boolean }

export function Picture({ banner, sizes, priority = false, className, alt = banner.name, mobile = true }: ArtProps) {
  const common = { alt, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', WIDE) }).props
  const small = mobile && banner.mobile_image_url ? getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile') }).props : null

  return (
    <picture className={className}>
      {small && <source media="(max-width: 699px)" srcSet={small.srcSet ?? small.src} sizes={sizes} width={small.width} height={small.height} />}
      <img {...desktop} />
    </picture>
  )
}

export function Art({ storeUrl, ...props }: ArtProps & { storeUrl: string }) {
  const picture = <Picture {...props} />
  return props.banner.link ? <Link href={toRoute(props.banner.link, storeUrl)}>{picture}</Link> : picture
}

export function Photo({ banner, sizes, className = 'photo', priority = false, alt = '' }: { banner: Banner; sizes: string; className?: string; priority?: boolean; alt?: string }) {
  return (
    <span className={className}>
      <Image src={banner.image_url} alt={alt} {...size(banner)} sizes={sizes} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
    </span>
  )
}

type CardOptions = { quickBuy: boolean; hover: boolean; badges: boolean; terms: boolean; rating: boolean }

const options = (settings: Settings): CardOptions => ({
  quickBuy: settings.quick_buy !== false,
  hover: settings.card_hover !== false,
  badges: settings.card_badges !== false,
  terms: settings.card_installments !== false,
  rating: settings.card_rating !== false,
})

function Card({ product, show, sizes, eager, priority }: { product: CardProduct; show: CardOptions; sizes: string; eager: boolean; priority: boolean }) {
  const prices = product.prices.data
  const [first, second] = product.images.data
  const quick = show.quickBuy ? quickBuySku(product) : null
  const off = show.badges && prices.has_promotion && prices.percent_discount >= 1 ? Math.round(prices.percent_discount) : 0
  const flags = show.badges ? (product.flags?.data ?? []) : []
  const installments = show.terms ? prices.installments?.data?.text : undefined
  const pix = show.terms && prices.pix && prices.pix.discount_percent > 0 ? prices.pix : null

  return (
    <li className="card">
      <a href={productHref(product.slug)} className="card-link">
        <span className="card-media">
          {first && <Image className="card-image" src={first.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />}
          {show.hover && second && <Image className="card-image card-alt" src={second.url} alt="" fill sizes={sizes} />}
          {(off > 0 || flags.length > 0) && (
            <span className="card-badges">
              {off > 0 && <span className="badge badge-sale">−{off}%</span>}
              <Flags flags={flags} />
            </span>
          )}
        </span>
        <span className="card-name">{product.name}</span>
      </a>
      {show.rating && product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
      <Price prices={prices} />
      {installments && <p className="card-terms">{installments}</p>}
      {pix && (
        <p className="card-pix">
          <strong>{brl(pix.price)}</strong> no Pix
        </p>
      )}
      {quick && <QuickBuy skuId={quick} name={product.name} labels={CARD_LABELS} />}
    </li>
  )
}

type GridProps = { products: CardProduct[]; settings: Settings; eager?: number; sizes?: string; className?: string; style?: CSSProperties }

export function Grid({ products, settings, eager = 0, sizes = CARD_SIZES, className = 'grid', style }: GridProps) {
  const show = options(settings)

  return (
    <ul className={className} data-card={settings.card_style ?? 'surface'} style={style}>
      {products.map((product, index) => (
        <Card key={product.id} product={product} show={show} sizes={sizes} eager={index < eager} priority={index < Math.min(eager, 2)} />
      ))}
    </ul>
  )
}

export function ExampleGrid({ count = 4 }: { count?: number }) {
  return (
    <ul className="grid" data-card="surface">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-media">
            <img className="card-image example" src={EXAMPLE_IMAGE} alt="" />
          </span>
          <span className="card-name">Produto de exemplo</span>
        </li>
      ))}
    </ul>
  )
}
