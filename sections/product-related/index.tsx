import { Grid, Hint, SectionHead, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  if (!model.product.similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <section className="section related">
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} />
      <Grid products={model.product.similars} settings={model.settings} />
    </section>
  )
}
