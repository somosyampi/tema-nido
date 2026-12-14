import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import type { ReactNode } from 'react'
import { Icon } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'

export const PHOTO_SIZES = '(min-width: 900px) 50vw, 92vw'
export const THUMB = { width: 72, height: 72 }
export const TILE = { width: 480, height: 480 }
const KIT_LABELS = { add: 'Adicionar kit ao carrinho' }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

function Info({ tabs, cards, panels }: { tabs: boolean; cards: boolean; panels: { title: string; open?: boolean; body: ReactNode }[] }) {
  if (cards)
    return (
      <div className="info-cards">
        {panels.map((panel) => (
          <section key={panel.title} className="info-card">
            <h2>{panel.title}</h2>
            {panel.body}
          </section>
        ))}
      </div>
    )
  if (!tabs) return panels.map((panel) => <Accordion key={panel.title} title={panel.title} open={panel.open}>{panel.body}</Accordion>)

  return (
    <div className="tabs info-tabs">
      <fieldset className="tabs-list">
        <legend className="sr-only">Informações do produto</legend>
        {panels.map((panel, index) => (
          <label key={panel.title} className="tab">
            <input type="radio" name="informacoes" defaultChecked={index === 0} />
            {panel.title}
          </label>
        ))}
      </fieldset>
      {panels.map((panel) => (
        <div key={panel.title} className="tab-panel">
          {panel.body}
        </div>
      ))}
    </div>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const gallery = model.settings.product_gallery ?? 'side'
  const perks: Settings[] = settings.perks.filter((perk: Settings) => perk.text)
  const panels = [
    product.description ? { title: 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> } : null,
    settings.shipping_title
      ? {
          title: settings.shipping_title as string,
          body: (
            <>
              {settings.shipping_text?.length > 0 && <RichText value={settings.shipping_text} />}
              {store.pages.length > 0 && (
                <ul className="product-pages">
                  {store.pages.map((page) => (
                    <li key={page.slug}>
                      <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ),
        }
      : null,
  ].filter((panel) => panel !== null)

  return (
    <div className="page product-page" data-gallery={gallery} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={gallery === 'grid' ? TILE : THUMB}
        labels={{
          add: settings.add_label || 'Adicionar ao carrinho',
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {perks.length > 0 && (
          <ul className="product-perks">
            {perks.map((perk, index) => (
              <li key={index}>
                <Icon name={perk.icon ?? 'truck'} />
                {perk.text}
              </li>
            ))}
          </ul>
        )}
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { ...KIT_LABELS, eyebrow: settings.kits_title } : KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {panels.length > 0 && <Info tabs={model.settings.product_info === 'tabs'} cards={settings.info_layout !== 'panels'} panels={panels} />}
      </ProductView>
    </div>
  )
}
