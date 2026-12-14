import { RichText } from '@useyampi/store-components/rich-text'
import { Action, Title, tone, type Props } from '../../src/shared'

export default function Text({ settings, store }: Props) {
  return (
    <section className="section text" data-align={settings.align} data-narrow={settings.narrow || undefined} data-tone={tone(settings) ? '' : undefined} style={tone(settings)}>
      {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
      <Title text={settings.title} />
      {settings.text.length > 0 && <RichText value={settings.text} />}
      <Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} kind="secondary" />
    </section>
  )
}
