import { Accordion } from '@yampi/store-components/accordion'
import { Crumbs } from '@yampi/store-components/crumbs'
import { JsonLd } from '@yampi/store-components/json-ld'
import { KitOffer } from '@yampi/store-components/kit'
import { plain } from '@yampi/store-components/lib/format'
import { productSchema } from '@yampi/store-components/lib/schema'
import { ProductView } from '@yampi/store-components/product-view'
import { Prose } from '@yampi/store-components/prose'
import { RichText } from '@yampi/store-components/rich-text'
import { Video } from '@yampi/store-components/video'
import { Icon } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'

const PHOTO_SIZES = '(min-width: 900px) 50vw, 92vw'
const THUMB = { width: 72, height: 72 }
const KIT_LABELS = { add: 'Adicionar kit ao carrinho' }

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const perks: Settings[] = settings.perks.filter((perk: Settings) => perk.text)

  return (
    <div className="page product-page" data-gallery={settings.gallery}>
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
        tiers={product.tiers}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={store.cashbacks}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{ add: settings.add_label || 'Adicionar ao carrinho' }}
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
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {product.description && (
          <Accordion title="Descrição" open={settings.description_open}>
            <Prose html={product.description} />
          </Accordion>
        )}
        {settings.shipping_title && (
          <Accordion title={settings.shipping_title}>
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
          </Accordion>
        )}
      </ProductView>
    </div>
  )
}
