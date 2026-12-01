import { Questions } from '@yampi/store-components/questions'
import { Reviews } from '@yampi/store-components/reviews'
import { Hint, type Props } from '../../src/shared'

export default function ProductFeedback({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { rated, questions, totals } = model.product
  const reviews = rated && rated.ratings.total > 0 && <Reviews {...rated} visible={settings.visible ?? 4} />
  const asked = questions.length > 0 && <Questions questions={questions} />
  if (!reviews && !asked) return preview && <Hint>Este produto ainda não tem avaliações nem dúvidas. A seção aparece quando ele tiver.</Hint>
  if (!reviews || !asked) return <div className="section feedback">{reviews || asked}</div>

  return (
    <div className="section feedback tabs">
      <fieldset className="tabs-list">
        <legend className="sr-only">Opiniões sobre o produto</legend>
        <label className="tab">
          <input type="radio" name="opinioes" defaultChecked />
          Avaliações <span>{totals[0]}</span>
        </label>
        <label className="tab">
          <input type="radio" name="opinioes" />
          Dúvidas <span>{totals[1]}</span>
        </label>
      </fieldset>
      <div className="tab-panel">{reviews}</div>
      <div className="tab-panel">{asked}</div>
    </div>
  )
}
