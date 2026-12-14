import { https, type Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Hint, Photo, SectionHead, tone, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

type Room = { key: string | number; name: string; href: string; banner: Banner | null; cover: string | null; icon: string }

const GUESSES: [string, RegExp][] = [
  ['dining', /jantar/],
  ['sofa', /sala|estar|sofa/],
  ['bed', /quarto|cama|dormit|infantil/],
  ['kitchen', /cozinha|mesa posta|utilidade/],
  ['bath', /banh|lavabo/],
  ['office', /escritorio|office|trabalho/],
  ['garden', /jardim|externa|varanda|planta/],
  ['decor', /decora|ilumina|luminaria/],
]

const iconFor = (name: string) => {
  const plain = name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  return GUESSES.find(([, pattern]) => pattern.test(plain))?.[0] ?? 'home'
}

export default function Rooms({ settings, store, preview }: Props) {
  const chosen: Settings[] = settings.items.filter((item: Settings) => item.category)
  const rooms: Room[] = chosen.length
    ? chosen.map((item, index) => ({
        key: index,
        name: item.name || item.category.name,
        href: `/${item.category.slug}`,
        banner: item.banners[0] ?? null,
        cover: null,
        icon: item.icon,
      }))
    : store.categories.slice(0, settings.columns ?? 4).map((category) => ({
        key: category.id,
        name: category.name,
        href: `/${category.slug}`,
        banner: null,
        cover: category.category_cover ? https(category.category_cover) : null,
        icon: iconFor(category.name),
      }))
  if (!rooms.length) return preview && <Hint>Escolha a categoria de cada ambiente.</Hint>
  const icons = settings.style === 'icon'
  const sizes = `(min-width: 900px) ${Math.round(100 / (settings.columns ?? 4))}vw, 44vw`

  return (
    <section className="section rooms" data-style={settings.style} data-tone={tone(settings) ? '' : undefined} style={{ ...tone(settings), '--columns': settings.columns } as CSSProperties}>
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} />
      <ul className="rooms-list">
        {rooms.map((room) => (
          <li key={room.key}>
            <a href={room.href} className="room">
              <span className="room-media" data-icon={icons || (!room.banner && !room.cover) ? '' : undefined}>
                {icons || (!room.banner && !room.cover) ? (
                  <Icon name={room.icon} className="room-icon" />
                ) : room.banner ? (
                  <Photo banner={room.banner} sizes={sizes} className="room-photo" />
                ) : (
                  <Image src={room.cover!} alt="" fill sizes={sizes} />
                )}
              </span>
              <span className="room-name">
                {room.name}
                <Icon name="arrow" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      {preview && !chosen.length && <Hint>Escolha a categoria de cada ambiente. Até lá, a seção mostra as categorias principais da loja.</Hint>}
    </section>
  )
}
