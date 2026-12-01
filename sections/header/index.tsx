import { CartButton } from '@yampi/store-components/cart'
import { CloseIcon, MenuIcon } from '@yampi/store-components/icons'
import { toRoute } from '@yampi/store-components/lib/routes'
import { SearchBox } from '@yampi/store-components/search'
import { Icon } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir carrinho, {count} item', open_other: 'Abrir carrinho, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const links: Settings[] = settings.links.filter((link: Settings) => link.label && link.url)

  return (
    <header className="header" data-logo={settings.logo_position} data-menu={settings.menu_style} data-sticky={settings.sticky ? '' : undefined}>
      <div className="header-bar">
        <button className="icon-button menu-open" popoverTarget="menu" aria-label="Abrir menu">
          <MenuIcon />
        </button>

        <a href="/" className="logo">
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes={`${model.settings.logo_width ?? 132}px`} loading="eager" /> : store.name}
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

        <SearchBox
          endpoint={model.searchUrl}
          storeId={store.id}
          complete={settings.search_complete !== false}
          popular={settings.search_popular !== false}
          labels={settings.search_placeholder ? { placeholder: settings.search_placeholder } : undefined}
        />

        <CartButton labels={CART_LABELS} />
      </div>
    </header>
  )
}
