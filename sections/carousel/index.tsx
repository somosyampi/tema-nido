import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CSSProperties } from 'react'
import { RailButtons } from '../../src/rail'
import { Photo, SectionHead, exampleBanner, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

const SIZES = { small: '(min-width: 900px) 18vw, 44vw', medium: '(min-width: 900px) 26vw, 70vw', large: '(min-width: 900px) 40vw, 84vw' }

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const sizes = SIZES[settings.size as keyof typeof SIZES] ?? SIZES.medium

  return (
    <section className="section carousel" data-size={settings.size} style={{ '--ratio': settings.ratio } as CSSProperties}>
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text}>
        <RailButtons />
      </SectionHead>
      <ul className="rail" aria-label={settings.title || 'Imagens'}>
        {banners.map((banner) => {
          const figure = (
            <figure>
              <Photo banner={banner} sizes={sizes} className="carousel-photo" alt={settings.captions ? '' : banner.name} />
              {settings.captions && banner.name && <figcaption>{banner.name}</figcaption>}
            </figure>
          )
          return <li key={banner.id}>{banner.link ? <Link href={toRoute(banner.link, store.base_url)}>{figure}</Link> : figure}</li>
        })}
      </ul>
    </section>
  )
}
