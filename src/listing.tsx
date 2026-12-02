import { Crumbs } from '@yampi/store-components/crumbs'
import { FILTERS_ID, Filters } from '@yampi/store-components/filters'
import { prose } from '@yampi/store-components/lib/format'
import { fill, plural } from '@yampi/store-components/lib/labels'
import { SORTS, listingHref, toggleFilter, type Facet, type ListingState, type Sort } from '@yampi/store-components/lib/routes'
import type { Category } from '@yampi/store-components/lib/types'
import type { ListingPage, Store } from '@yampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { Grid, type Settings } from './shared'

const ORDER: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function pageList(page: number, pages: number) {
  const shown = [...new Set([1, page - 1, page, page + 1, pages])].filter((number) => number >= 1 && number <= pages).sort((a, b) => a - b)
  return shown.flatMap((number, index) => (index && number - shown[index - 1] > 1 ? [null, number] : [number]))
}

function Pagination({ state, pages, href }: { state: ListingState; pages: number; href: (state: ListingState) => string }) {
  if (pages < 2) return null

  return (
    <nav aria-label="Paginação" className="pagination">
      {state.page > 1 && (
        <a href={href({ ...state, page: state.page - 1 })} rel="prev" className="pagination-step">
          Anterior
        </a>
      )}
      <ol>
        {pageList(state.page, pages).map((number, index) => (
          <li key={number ?? `salto-${index}`}>
            {number === null ? (
              <span aria-hidden="true">…</span>
            ) : (
              <a href={href({ ...state, page: number })} aria-current={number === state.page ? 'page' : undefined} aria-label={fill('Página {page}', { page: number })}>
                {number}
              </a>
            )}
          </li>
        ))}
      </ol>
      {state.page < pages && (
        <a href={href({ ...state, page: state.page + 1 })} rel="next" className="pagination-step">
          Próxima
        </a>
      )}
    </nav>
  )
}

function FilterBar({ facets, state, href }: { facets: Facet[]; state: ListingState; href: (state: ListingState) => string }) {
  const chosen = (group: Facet) => group.options.filter((option) => state.filters?.[group.param]?.includes(option.value)).length

  return (
    <div className="filter-bar">
      {facets.map((group, index) => (
        <div key={group.param + group.label}>
          <button className="toolbar-button" popoverTarget={`filtro-${index}`} style={{ anchorName: `--filtro-${index}` } as CSSProperties} data-active={chosen(group) ? '' : undefined}>
            {group.label}
            {chosen(group) > 0 && ` (${chosen(group)})`}
          </button>
          <ul id={`filtro-${index}`} popover="auto" className="filter-menu" style={{ positionAnchor: `--filtro-${index}` } as CSSProperties}>
            {group.options.map((option) => (
              <li key={option.value}>
                <a href={href(toggleFilter(state, group.param, option.value))} rel="nofollow" aria-current={state.filters?.[group.param]?.includes(option.value) ? 'true' : undefined}>
                  {option.color ? <span className="swatch" style={{ background: option.color }} /> : <span className="check" />}
                  {option.label}
                  {option.count !== undefined && <span className="note">{option.count}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {Object.values(state.filters ?? {}).flat().length > 0 && (
        <a href={href({ sort_by: state.sort_by, page: 1 })} rel="nofollow" className="filters-clear">
          Limpar filtros
        </a>
      )}
    </div>
  )
}

type ListingProps = { store: Store; listing: ListingPage; settings: Settings; globals: Settings; empty?: string; after?: ReactNode }

export function ListingView({ store, listing, settings, globals, empty, after }: ListingProps) {
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const mode = globals.listing_filters ?? 'sidebar'
  const facets =
    mode === 'hidden'
      ? []
      : listing.facets.filter(({ param }) => (settings.filter_brands || !param.startsWith('brand')) && (settings.filter_categories || !param.startsWith('categor')))
  const href = (state: ListingState) => listingHref(listing.base, state, listing.extra)
  const { state } = listing
  const sorts = ORDER.filter((sort) => settings[`sort_${sort}`] !== false)
  const filtering = Object.values(state.filters ?? {}).flat().length
  const columns = settings.columns ?? 4
  const style = { '--columns': columns, '--columns-mobile': settings.columns_mobile } as CSSProperties
  const desktop = mode === 'sidebar' && facets.length ? `calc((100vw - 320px) / ${Math.min(columns, 3)})` : `${Math.ceil(100 / columns)}vw`
  const sizes = `(min-width: 1000px) ${desktop}, (min-width: 700px) ${Math.ceil(100 / Math.min(columns, 4))}vw, ${Math.ceil(100 / (settings.columns_mobile ?? 2))}vw`

  return (
    <div className="page listing" data-filters={facets.length ? mode : 'hidden'} data-align={settings.title_align} style={style}>
      <header className="listing-head">
        {settings.show_breadcrumbs && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={listing.title} siteUrl={listing.siteUrl} />}
        <h1>{listing.title}</h1>
        {settings.show_count && <p className="listing-count">{plural('{count} produto', '{count} produtos', listing.total)}</p>}
        {parent && siblings.length > 0 && (
          <nav aria-label="Subcategorias" className="chips">
            <a href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo
            </a>
            {siblings.map((child) => (
              <a key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </a>
            ))}
          </nav>
        )}
      </header>

      <div className="toolbar">
        {mode === 'top' && facets.length > 0 && <FilterBar facets={facets} state={state} href={href} />}
        {mode !== 'top' && facets.length > 0 && (
          <button className="toolbar-button filters-open" popoverTarget={FILTERS_ID}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
            Filtrar{filtering > 0 && ` (${filtering})`}
          </button>
        )}
        <div className="sort">
          <button className="toolbar-button" popoverTarget="ordenar" aria-label={`Ordenar por: ${state.sort_by ? SORTS[state.sort_by] : 'Destaques'}`}>
            Ordenar: <strong>{state.sort_by ? SORTS[state.sort_by] : 'Destaques'}</strong>
          </button>
          <ul id="ordenar" popover="auto" className="sort-list">
            {[undefined, ...sorts].map((sort) => (
              <li key={sort ?? 'destaques'}>
                <a href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined}>
                  {sort ? SORTS[sort] : 'Destaques'}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="listing-body">
        {mode !== 'top' && (
          <Filters
            facets={facets}
            state={state}
            base={listing.base}
            extra={listing.extra}
            total={listing.total}
            open={settings.filters_open === 'all' ? undefined : Number(settings.filters_open)}
            exclusive={settings.filters_exclusive}
          />
        )}
        <div className="listing-results">
          {listing.products.length > 0 ? <Grid products={listing.products} settings={globals} eager={4} sizes={sizes} /> : <p className="empty">{empty || 'Nenhum produto encontrado.'}</p>}
          <Pagination state={state} pages={listing.pages} href={href} />
        </div>
      </div>

      {after}
      {settings.show_description && listing.description && state.page === 1 && <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(listing.description, 2) }} />}
    </div>
  )
}
