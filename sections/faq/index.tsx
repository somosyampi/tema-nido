import { RichText } from '@useyampi/store-components/rich-text'
import { Action, SectionHead, tone, type Props, type Settings } from '../../src/shared'

export default function Faq({ settings, store }: Props) {
  const items: Settings[] = settings.items.filter((item: Settings) => item.question)
  if (!items.length) return null

  return (
    <section className="section faq" data-layout={settings.layout} data-tone={tone(settings) ? '' : undefined} style={tone(settings)}>
      <div className="faq-intro">
        <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} align={settings.layout === 'stacked' ? 'center' : undefined} />
        <Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} kind="secondary" />
      </div>
      <div className="faq-list">
        {items.map((item, index) => (
          <details key={index} className="faq-item" open={settings.open_first && index === 0}>
            <summary>{item.question}</summary>
            <RichText value={item.answer} />
          </details>
        ))}
      </div>
    </section>
  )
}
