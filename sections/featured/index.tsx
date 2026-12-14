import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Action, ExampleGrid, Grid, Hint, Photo, SectionHead, exampleBanner, tone, type Props } from '../../src/shared'

export default function Featured({ settings, store, model, preview }: Props) {
  const products = settings.products as CardProduct[]
  const banner = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  if (!products.length && !preview) return null

  return (
    <section className="section featured" data-flip={settings.flip || undefined} data-media={banner ? undefined : 'none'} data-tone={tone(settings) ? '' : undefined} style={tone(settings)}>
      {banner && <Photo banner={banner} sizes="(min-width: 900px) 40vw, 100vw" className="featured-media" />}
      <div className="featured-body">
        <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} />
        {products.length ? <Grid products={products} settings={model.settings} sizes="(min-width: 900px) 22vw, 46vw" className="grid grid-pair" /> : <ExampleGrid count={2} />}
        {!products.length && <Hint>Escolha até quatro produtos para esta seção.</Hint>}
        <Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} kind="link" />
      </div>
    </section>
  )
}
