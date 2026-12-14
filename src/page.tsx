import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind } from '@useyampi/storefront-core/theme'
import type { Settings } from './shared'

const CART_LABELS = { title: 'Carrinho', close: 'Fechar carrinho', empty: 'Seu carrinho está vazio.', failed: 'Não foi possível atualizar o carrinho. Tente novamente.' }

const cartOptions = (settings: Settings) => ({
  variant: settings.cart_layout as string,
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => {
    const Own = registry[section.type]

    return (
      // @ts-expect-error
      <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group} data-space={section.settings.spacing ?? undefined}>
        {Own && <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} />}
      </yampi-section>
    )
  })
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function Content({ model }: { model: Model }) {
  if (model.page === 'home')
    return (
      <div className="home">
        <h1 className="sr-only">{model.store.name}</h1>
        <Sections model={model} />
      </div>
    )
  if (model.page !== 'not-found') return <Sections model={model} />

  return (
    <div className="page not-found">
      <svg className="not-found-art" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <path d="M14 62c10 10 82 10 92 0M20 56c14 8 66 8 80 0M28 50c10 5 54 5 64 0" />
        <path d="M60 46V18M60 30c-8-2-12-8-12-14 8 0 12 6 12 14ZM60 26c6-1 10-6 10-12-6 0-10 5-10 12Z" />
      </svg>
      <p className="eyebrow">Erro 404</p>
      <h1>Esta página saiu do ninho</h1>
      <p className="lead">O endereço pode ter mudado ou o produto saiu de linha. Que tal recomeçar pela página inicial?</p>
      <a href="/" className="button">
        Voltar para a loja
      </a>
    </div>
  )
}

export function Page({ model }: { model: Model }) {
  const { store } = model

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main id="conteudo" data-width={model.settings.page_layout === 'full' ? 'full' : undefined}>
          <Content model={model} />
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
