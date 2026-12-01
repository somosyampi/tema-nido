import type { CollectionValue } from '@yampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { RailButtons } from '../../src/rail'
import { ExampleGrid, Grid, Hint, SectionHead, tone, type Props } from '../../src/shared'

export default function Shelf({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const style = { ...tone(settings), '--columns': settings.columns } as CSSProperties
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
      <Grid products={collection.products.slice(0, settings.count ?? 4)} settings={model.settings} className={settings.layout === 'rail' ? 'grid rail' : 'grid'} />
    </section>
  )
}
