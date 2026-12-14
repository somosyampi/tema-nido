import { RichText } from '@useyampi/store-components/rich-text'
import { Action, Photo, Title, exampleBanner, tone, type Props } from '../../src/shared'

export default function ImageText({ settings, store, preview }: Props) {
  const banner = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)

  return (
    <section
      className="section split"
      data-flip={settings.flip || undefined}
      data-width={settings.media_width}
      data-panel={settings.panel ? '' : undefined}
      data-media={banner ? undefined : 'none'}
      data-tone={tone(settings) ? '' : undefined}
      style={tone(settings)}
    >
      {banner && <Photo banner={banner} sizes={settings.media_width === 'wide' ? '(min-width: 900px) 58vw, 100vw' : '(min-width: 900px) 50vw, 100vw'} className="split-media" />}
      <div className="split-body">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} />
        <RichText value={settings.text} />
        <Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} kind="secondary" />
      </div>
    </section>
  )
}
