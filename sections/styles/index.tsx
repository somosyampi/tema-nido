import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Icon } from '../../src/icons'
import { ExampleGrid, Grid, Hint, Photo, SectionHead, tone, type Props, type Settings } from '../../src/shared'

export default function Styles({ id, settings, model, preview }: Props) {
  const given: Settings[] = settings.tabs.filter((tab: Settings) => (tab.collection as CollectionValue | null)?.products.length)
  const tabs = given.length || !preview ? given : settings.tabs
  if (!tabs.length) return null
  const title = settings.title || 'Estilos'

  return (
    <section className="section styles" data-tone={tone(settings) ? '' : undefined} style={tone(settings)}>
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} />
      <div className="tabs">
        <fieldset className="tabs-list">
          <legend className="sr-only">{title}</legend>
          {tabs.map((tab, index) => (
            <label key={index} className="tab">
              <input type="radio" name={`${id}-estilo`} defaultChecked={index === 0} />
              {tab.label || tab.collection?.name || `Estilo ${index + 1}`}
            </label>
          ))}
        </fieldset>
        {tabs.map((tab, index) => {
          const collection = tab.collection as CollectionValue | null
          const banner = tab.banners?.[0]
          // ponytail: com a foto, a vitrine tem três colunas e mostra um múltiplo de três produtos; para o número exato, troque a grade por um trilho.
          const count = banner ? Math.max(3, Math.floor((settings.count ?? 4) / 3) * 3) : (settings.count ?? 4)

          return (
            <div key={index} className="tab-panel" data-photo={banner ? '' : undefined}>
              {tab.text && <p className="lead">{tab.text}</p>}
              {banner && <Photo banner={banner} sizes="(min-width: 900px) 22vw, 100vw" className="tab-photo" />}
              {collection?.products.length ? (
                <Grid products={collection.products.slice(0, count)} settings={model.settings} sizes="(min-width: 1200px) 300px, (min-width: 700px) 24vw, 64vw" className="grid rail-small" />
              ) : (
                <ExampleGrid count={banner ? 3 : count} />
              )}
              {collection && settings.more_label && (
                <a className="more" href={`/${collection.slug}/l`}>
                  {settings.more_label}
                  <Icon name="arrow" />
                </a>
              )}
            </div>
          )
        })}
      </div>
      {preview && !given.length && <Hint>Escolha a coleção de cada estilo.</Hint>}
    </section>
  )
}
