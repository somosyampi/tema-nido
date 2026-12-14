import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { SectionHead, tone, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Perks({ settings, store }: Props) {
  if (!settings.items.length) return null

  return (
    <section
      className="section perks"
      data-layout={settings.layout}
      data-tone={tone(settings) ? '' : undefined}
      style={{ ...tone(settings), '--perk-icon': settings.icon_color ?? undefined } as CSSProperties}
    >
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} align="center" />
      <ul className="perks-list">
        {settings.items.map((item: Settings, index: number) => {
          const body = (
            <>
              <span className="perk-icon">
                <Icon name={item.icon ?? 'truck'} />
              </span>
              <span className="perk-text">
                {item.title && <strong>{item.title}</strong>}
                {item.text && <span>{item.text}</span>}
              </span>
            </>
          )
          return <li key={index}>{item.link ? <Link href={toRoute(item.link, store.base_url)}>{body}</Link> : body}</li>
        })}
      </ul>
    </section>
  )
}
