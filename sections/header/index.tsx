import { CartButton } from '@useyampi/store-components/cart'
import { CloseIcon, MenuIcon, SearchIcon } from '@useyampi/store-components/icons'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { SearchBox } from '@useyampi/store-components/search'
import { Icon } from '../../src/icons'
import { lines, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir carrinho, {count} item', open_other: 'Abrir carrinho, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const theme = model.settings
  const layout = theme.header_layout ?? 'inline'
  const links: Settings[] = settings.links.filter((link: Settings) => link.label && link.url)
  const search = (
    <SearchBox
      endpoint={model.searchUrl}
      storeId={store.id}
      complete={settings.search_complete !== false}
      popular={settings.search_popular !== false}
      terms={lines(settings.search_terms)}
      panel={layout === 'minimal' ? 'busca' : undefined}
      labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
    />
  )

  return (
    <header
      className="header"
      data-layout={layout}
      data-sticky={theme.header_sticky === false ? undefined : ''}
      data-transparent={theme.header_transparent ? '' : undefined}
      data-mobile-menu={theme.mobile_menu ?? 'drawer'}
    >
      <div className="header-bar">
        <button className="icon-button menu-open" popoverTarget="menu" aria-label="Abrir menu">
          <MenuIcon />
        </button>

        <a href="/" className="logo">
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes={`${theme.logo_width ?? 132}px`} loading="eager" /> : store.name}
        </a>

        <nav id="menu" popover="auto" className="menu" aria-label="Menu">
          <div className="menu-head">
            <span className="menu-title">Menu</span>
            <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
              <CloseIcon />
            </button>
          </div>
          <ul className="menu-list">
            {store.categories.map((category) => (
              <li key={category.id}>
                <a href={`/${category.slug}`}>{category.name}</a>
                {category.children?.data.length ? (
                  <div className="menu-panel">
                    <ul>
                      {category.children.data.map((child) => (
                        <li key={child.id}>
                          <a href={`/${category.slug}/${child.slug}`}>{child.name}</a>
                        </li>
                      ))}
                    </ul>
                    <a className="more" href={`/${category.slug}`}>
                      Ver tudo em {category.name}
                      <Icon name="arrow" />
                    </a>
                  </div>
                ) : null}
              </li>
            ))}
            {settings.promotions &&
              store.promotions.map((promotion) => (
                <li key={promotion.slug}>
                  <a href={`/promocoes/${promotion.slug}`} className="menu-sale">
                    {promotion.name}
                  </a>
                </li>
              ))}
            {links.map((link, index) => (
              <li key={index}>
                <Link href={toRoute(link.url, store.base_url)}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {layout === 'minimal' ? (
          <>
            <button className="icon-button search-open" popoverTarget="busca" aria-label="Abrir a busca">
              <SearchIcon />
            </button>
            <div id="busca" popover="auto" className="search-panel">
              {search}
            </div>
          </>
        ) : (
          search
        )}

        <CartButton labels={CART_LABELS} />
      </div>
    </header>
  )
}
