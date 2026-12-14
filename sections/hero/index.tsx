import type { Banner } from '@useyampi/store-components/lib/home'
import { fill } from '@useyampi/store-components/lib/labels'
import type { CSSProperties } from 'react'
import { Action, Art, Picture, Title, exampleBanner, type Props, type Settings } from '../../src/shared'

const LABELS = { region: 'Destaques', slide: 'Ir para o banner {index} de {total}' }

function Slide({ slide, settings, storeUrl, priority }: { slide: Settings; settings: Settings; storeUrl: string; priority: boolean }) {
  const banner: Banner | undefined = slide.banners[0]
  const split = settings.layout === 'split'

  if (settings.layout === 'image') return banner ? <Art banner={banner} storeUrl={storeUrl} sizes={settings.full ? '100vw' : '(min-width: 1360px) 1320px, 100vw'} priority={priority} className="hero-art" /> : null

  return (
    <div className="hero-slide" data-media={banner ? undefined : 'none'}>
      {banner && <Picture banner={banner} sizes={split ? '(min-width: 900px) 55vw, 100vw' : '100vw'} priority={priority} className="hero-media" />}
      <div className="hero-text">
        {slide.eyebrow && <p className="eyebrow">{slide.eyebrow}</p>}
        <Title text={slide.title} />
        {slide.text && <p className="lead">{slide.text}</p>}
        {(slide.cta_label || slide.link_label) && (
          <div className="actions">
            <Action label={slide.cta_label} link={slide.cta_link} storeUrl={storeUrl} />
            <Action label={slide.link_label} link={slide.link_url} storeUrl={storeUrl} kind="link" />
          </div>
        )}
      </div>
    </div>
  )
}

export default function Hero({ id, settings, store, preview }: Props) {
  const image = settings.layout === 'image'
  const given: Settings[] = settings.slides.filter((slide: Settings) => !image || slide.banners.length)
  const slides = given.length || !preview ? given : [{ banners: image ? [exampleBanner(-1)] : [], title: 'Banner principal' }]
  if (!slides.length) return null

  const style = { '--hero-panel': settings.panel_color ?? undefined, '--hero-text': settings.text_color ?? undefined, '--hero-shade': (settings.overlay ?? 35) / 100 } as CSSProperties
  const attributes = { 'data-layout': settings.layout, 'data-height': settings.height, 'data-flip': settings.flip || undefined, 'data-align': settings.align, 'data-full': settings.full || undefined }
  const drawn = slides.map((slide, index) => <Slide key={index} slide={slide} settings={settings} storeUrl={store.base_url} priority={index === 0} />)

  if (drawn.length === 1)
    return (
      <section className="hero" style={style} {...attributes}>
        {drawn[0]}
      </section>
    )

  // ponytail: sem troca automática, que pede JavaScript; cada marcador é um link para o banner dele.
  return (
    <section className="hero hero-carousel" style={style} {...attributes} aria-roledescription="carrossel" aria-label={LABELS.region}>
      <div className="hero-track" tabIndex={0}>
        {drawn.map((slide, index) => (
          <div key={index} id={`${id}-${index + 1}`} className="hero-cell">
            {slide}
          </div>
        ))}
      </div>
      <nav className="dots" aria-label={LABELS.region}>
        {drawn.map((_, index) => (
          <a key={index} href={`#${id}-${index + 1}`} aria-label={fill(LABELS.slide, { index: index + 1, total: drawn.length })} />
        ))}
      </nav>
    </section>
  )
}
