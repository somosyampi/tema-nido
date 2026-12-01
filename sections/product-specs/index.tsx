import { plain } from '@yampi/store-components/lib/format'
import { plural } from '@yampi/store-components/lib/labels'
import { Prose } from '@yampi/store-components/prose'
import { RichText } from '@yampi/store-components/rich-text'
import { Icon } from '../../src/icons'
import { Hint, Title, type Props } from '../../src/shared'
import { specs } from '../../src/specs'

export default function ProductSpecs({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { product } = model
  const sheet = specs(product.specifications, plain)
  const rows = [...(sheet?.rows ?? [])]
  if (settings.show_variations) for (const variation of product.variations) rows.push([variation.name, variation.values.data.map((value) => value.value).join(', ')])
  if (settings.show_brand && product.brand) rows.push(['Marca', product.brand])
  if (settings.show_warranty && product.warranty) rows.push(['Garantia', plural('{count} mês', '{count} meses', product.warranty)])
  if (settings.show_reference && product.skus.length === 1 && product.skus[0].sku) rows.push(['Referência', product.skus[0].sku])
  const loose = sheet ? null : product.specifications
  if (!rows.length && !loose) return preview && <Hint>Este produto ainda não tem especificações. A ficha aparece nos produtos que têm.</Hint>

  return (
    <section className="section specs">
      <div className="specs-intro">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} />
        {settings.text && <p className="lead">{settings.text}</p>}
      </div>
      <div className="specs-body">
        {rows.length > 0 && (
          <table className="specs-table">
            <tbody>
              {rows.map(([name, value], index) => (
                <tr key={index}>
                  <th scope="row">{name}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {sheet?.notes.map((note) => (
          <p key={note} className="specs-note">
            {note}
          </p>
        ))}
        {loose && <Prose html={loose} />}
        {settings.care?.length > 0 && (
          <aside className="specs-care">
            <Icon name="leaf" />
            <div>
              {settings.care_title && <h3>{settings.care_title}</h3>}
              <RichText value={settings.care} />
            </div>
          </aside>
        )}
      </div>
    </section>
  )
}
