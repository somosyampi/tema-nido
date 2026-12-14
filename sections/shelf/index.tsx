import type { CollectionValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { RailButtons } from '../../src/rail'
import { ExampleGrid, Grid, Hint, SectionHead, tone, type Props } from '../../src/shared'

export default function Shelf({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const columns = settings.columns ?? 4
  const rail = settings.layout === 'rail'
  const style = { ...tone(settings), '--columns': columns } as CSSProperties
  const sizes = rail
    ? `(min-width: 1000px) ${Math.ceil(100 / (columns + 0.35))}vw, (min-width: 700px) 40vw, 64vw`
    : `(min-width: 1000px) ${Math.ceil(100 / columns)}vw, (min-width: 700px) ${Math.ceil(100 / Math.min(columns, 4))}vw, 48vw`
  const marked = tone(settings) ? '' : undefined

  if (!collection?.products.length)
    return (
      preview && (
        <section className="section shelf" data-tone={marked} style={style}>
          <SectionHead eyebrow={settings.eyebrow} title={settings.title || 'Vitrine de produtos'} text={settings.text} />
          <ExampleGrid count={settings.columns ?? 4} />
          <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
        </section>
      )
    )

  return (
    <section className="section shelf" data-tone={marked} style={style}>
      <SectionHead
        eyebrow={settings.eyebrow}
        title={settings.title || collection.name}
        text={settings.text}
        more={settings.more_label ? { label: settings.more_label, href: `/${collection.slug}/l` } : null}
      >
        {settings.layout === 'rail' && <RailButtons />}
      </SectionHead>
      <Grid products={collection.products.slice(0, settings.count ?? 4)} settings={model.settings} sizes={sizes} className={rail ? 'grid rail' : 'grid'} />
    </section>
  )
}
