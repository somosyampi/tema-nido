import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, exampleBanner, type Props } from '../../src/shared'

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1), exampleBanner(-2)]
  if (!banners.length) return null
  const share = (index: number) => (settings.layout === 'mosaic' && banners.length === 3 ? (index ? 34 : 66) : Math.round(100 / banners.length))

  return (
    <section className="section banners" data-count={banners.length} data-layout={settings.layout} data-full={settings.full || undefined}>
      {banners.map((banner, index) => (
        <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={`(min-width: 700px) ${share(index)}vw, 100vw`} className="banner" />
      ))}
    </section>
  )
}
