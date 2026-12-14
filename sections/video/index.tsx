import { Video } from '@useyampi/store-components/video'
import { EXAMPLE_IMAGE, Hint, SectionHead, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <section className="section video-section" data-layout={settings.layout}>
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} align={settings.layout === 'wide' ? 'center' : undefined} />
      {settings.url ? (
        <Video url={settings.url} title={settings.title ?? ''} sizes={settings.layout === 'wide' ? '(min-width: 900px) 70vw, 100vw' : '(min-width: 900px) 50vw, 100vw'} />
      ) : (
        <div className="video-example">
          <img src={EXAMPLE_IMAGE} alt="" />
          <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
        </div>
      )}
    </section>
  )
}
