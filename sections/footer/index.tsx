import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Title, type Props } from '../../src/shared'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', pinterest: 'Pinterest', youtube: 'YouTube', tiktok: 'TikTok', twitter: 'X' }

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const layout = model.settings.footer_layout ?? 'brand'
  const minimal = layout === 'minimal'
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email ? company.email : null
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => (settings[network] && company.social[`${network}_url`] ? [{ label, url: company.social[`${network}_url`]! }] : []))
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address.full_address].filter(Boolean)
  const social = profiles.length > 0 && (
    <ul className="footer-social" aria-label="Redes sociais">
      {profiles.map((profile) => (
        <li key={profile.label}>
          <a href={profile.url} target="_blank" rel="noopener">
            {profile.label}
          </a>
        </li>
      ))}
    </ul>
  )
  const payments = settings.show_payments && store.payments.length > 0 && <Payments payments={store.payments} />
  const contacts = (whatsapp || phone || email) && (
    <ul>
      {whatsapp && (
        <li>
          <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
            WhatsApp {whatsapp.formated_number}
          </a>
        </li>
      )}
      {phone && (
        <li>
          <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
        </li>
      )}
      {email && (
        <li>
          <a href={`mailto:${email}`}>{email}</a>
        </li>
      )}
    </ul>
  )

  if (minimal)
    return (
      <footer className="footer" data-layout="minimal">
        <div className="footer-top">
          <p className="footer-name">{store.name}</p>
          <Title text={settings.tagline} />
          {store.pages.length > 0 && (
            <nav aria-label="Atendimento">
              <ul className="footer-links">
                {store.pages.map((page) => (
                  <li key={page.slug}>
                    <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {contacts && <div className="footer-links">{contacts}</div>}
          {social}
        </div>
        <div className="footer-bottom">
          {payments}
          {legal.length > 0 && <p className="footer-legal">{legal.join(' · ')}</p>}
        </div>
      </footer>
    )

  return (
    <footer className="footer" data-layout={layout}>
      <div className="footer-top">
        <div className="footer-brand">
          {layout === 'columns' ? <p className="footer-name">{store.name}</p> : <Title text={settings.tagline} />}
          {settings.show_description && store.description && <p>{store.description}</p>}
          {social}
        </div>

        {store.categories.length > 0 && (
          <nav aria-label="Categorias no rodapé">
            <h2>Categorias</h2>
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <a href={`/${category.slug}`}>{category.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {store.pages.length > 0 && (
          <nav aria-label="Atendimento">
            <h2>Atendimento</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {contacts && (
          <div>
            <h2>Fale com a loja</h2>
            {contacts}
          </div>
        )}
      </div>

      <div className="footer-bottom">
        {layout === 'brand' && <p className="footer-name">{store.name}</p>}
        {payments}
        {legal.length > 0 && <p className="footer-legal">{legal.join(' · ')}</p>}
      </div>
    </footer>
  )
}
