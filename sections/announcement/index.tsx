import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Store } from '@useyampi/storefront-core/model'
import { lines, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter((text): text is string => !!text)
}

export default function Announcement({ settings, store }: Props) {
  const written = lines(settings.text)
  const messages = written.length ? written : payment(store)
  if (!messages.length) return null
  const moving = settings.scroll && messages.length > 1
  const items = messages.map((message, index) => <span key={index}>{message}</span>)
  const track = (
    <span className="announcement-track">
      <span className="announcement-group">{items}</span>
      {moving && (
        <span className="announcement-group" aria-hidden="true">
          {items}
        </span>
      )}
    </span>
  )

  return (
    <div className="announcement" data-only-home={settings.only_home || undefined} data-moving={moving || undefined}>
      {settings.link ? <Link href={toRoute(settings.link, store.base_url)}>{track}</Link> : <p>{track}</p>}
      {moving && (
        <label className="announcement-pause">
          <input type="checkbox" />
          <span className="sr-only">Pausar as mensagens</span>
        </label>
      )}
    </div>
  )
}
