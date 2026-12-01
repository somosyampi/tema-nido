import { https } from '@yampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { SectionHead, tone, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

type Tile = { id: number; name: string; href: string; cover: string | null }

export default function Categories({ settings, store }: Props) {
  const covers = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category.category_cover]))
  const chosen: Tile[] = settings.items.flatMap(({ category, banners }: Settings) => {
    if (!category) return []
    const cover = banners[0]?.image_url ?? covers.get(category.id)
    return [{ id: category.id, name: category.name, href: `/${category.slug}`, cover: cover ? https(cover) : null }]
  })
  const tiles = chosen.length ? chosen : store.categories.map((category) => ({ id: category.id, name: category.name, href: `/${category.slug}`, cover: category.category_cover ? https(category.category_cover) : null }))
  if (!tiles.length) return null
  const pills = settings.style === 'pill'

  return (
    <section className="section categories" data-style={settings.style} data-tone={tone(settings) ? '' : undefined} style={{ ...tone(settings), '--columns': settings.columns } as CSSProperties}>
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} align={pills ? 'center' : undefined} />
      <ul className="categories-list">
        {tiles.map((tile) => (
          <li key={tile.id}>
            <a href={tile.href}>
              {!pills && (
                <span className="category-media">
                  {tile.cover ? <Image src={tile.cover} alt="" fill sizes="(min-width: 900px) 15vw, 30vw" /> : <span className="category-initial">{tile.name.slice(0, 1)}</span>}
                </span>
              )}
              <span className="category-name">{tile.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
