import { useLanguage } from '../context/LanguageContext'

interface PaymentMilestone {
  id: string
  amount: number
  month: { en: string; fr: string }
  timing: { en: string; fr: string }
}

/** Quebec: TPS (GST) 5% + TVQ (QST) 9.975% — both applied on the pre-tax subtotal. */
const TPS_RATE = 0.05
const TVQ_RATE = 0.09975

const payments: PaymentMilestone[] = [
  {
    id: 'A',
    amount: 10000,
    month: { en: 'September 2026', fr: 'Septembre 2026' },
    timing: { en: 'Last 2 weeks of September', fr: '2 dernières semaines de septembre' },
  },
  {
    id: 'B',
    amount: 5000,
    month: { en: 'October 2026', fr: 'Octobre 2026' },
    timing: { en: 'Last 2 weeks of October', fr: '2 dernières semaines d\'octobre' },
  },
  {
    id: 'C',
    amount: 7500,
    month: { en: 'November 2026', fr: 'Novembre 2026' },
    timing: { en: 'Last 2 weeks of November', fr: '2 dernières semaines de novembre' },
  },
  {
    id: 'D',
    amount: 7500,
    month: { en: 'December 2026', fr: 'Décembre 2026' },
    timing: { en: 'Last 2 weeks of December', fr: '2 dernières semaines de décembre' },
  },
  {
    id: 'E',
    amount: 5000,
    month: { en: 'January 2027', fr: 'Janvier 2027' },
    timing: { en: 'Last 2 weeks of January', fr: '2 dernières semaines de janvier' },
  },
]

const TOTAL_DEV = payments.reduce((sum, p) => sum + p.amount, 0)

function calcTaxes(subtotal: number) {
  const tps = subtotal * TPS_RATE
  const tvq = subtotal * TVQ_RATE
  return { tps, tvq, total: subtotal + tps + tvq }
}

const TOTAL_TAXES = calcTaxes(TOTAL_DEV)

function formatCad(amount: number, lang: 'en' | 'fr', cents = true) {
  return amount.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA', {
    style: 'currency',
    currency: 'CAD',
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  })
}

function TaxBreakdown({
  subtotal,
  compact = false,
}: {
  subtotal: number
  compact?: boolean
}) {
  const { lang, t } = useLanguage()
  const { tps, tvq, total } = calcTaxes(subtotal)

  return (
    <div className={`tax-breakdown${compact ? ' compact' : ''}`}>
      <div className="tax-row">
        <span>{t({ en: 'Subtotal', fr: 'Sous-total' })}</span>
        <span>{formatCad(subtotal, lang, false)}</span>
      </div>
      <div className="tax-row">
        <span>{t({ en: 'TPS (5%)', fr: 'TPS (5 %)' })}</span>
        <span>{formatCad(tps, lang)}</span>
      </div>
      <div className="tax-row">
        <span>{t({ en: 'TVQ (9.975%)', fr: 'TVQ (9,975 %)' })}</span>
        <span>{formatCad(tvq, lang)}</span>
      </div>
      <div className="tax-row total">
        <span>{t({ en: 'Total', fr: 'Total' })}</span>
        <span>{formatCad(total, lang)}</span>
      </div>
    </div>
  )
}

export function InvestmentSchedule() {
  const { lang, t } = useLanguage()
  const maxAmount = Math.max(...payments.map((p) => p.amount))

  return (
    <div className="investment-section">
      <p className="investment-tax-note">
        {t({
          en: 'All amounts in CAD. Taxes: TPS (GST) 5% + TVQ (QST) 9.975% — Quebec standard rates applied to each payment subtotal.',
          fr: 'Tous les montants en CAD. Taxes : TPS 5 % + TVQ 9,975 % — taux standards du Québec appliqués au sous-total de chaque versement.',
        })}
      </p>

      <div className="investment-timeline">
        {payments.map((payment, index) => {
          const barWidth = (payment.amount / maxAmount) * 100
          const cumulativeSubtotal = payments.slice(0, index + 1).reduce((s, p) => s + p.amount, 0)
          const cumulativeTotal = calcTaxes(cumulativeSubtotal).total

          return (
            <div key={payment.id} className="investment-milestone">
              <div className="milestone-marker">
                <span className="milestone-id">{payment.id}</span>
                {index < payments.length - 1 && <span className="milestone-line" />}
              </div>
              <div className="milestone-body">
                <div className="milestone-header">
                  <div>
                    <strong>{payment.month[lang]}</strong>
                    <span className="milestone-timing">{payment.timing[lang]}</span>
                  </div>
                </div>
                <div className="milestone-bar-wrap">
                  <div className="milestone-bar" style={{ width: `${barWidth}%` }} />
                </div>
                <TaxBreakdown subtotal={payment.amount} compact />
                <span className="milestone-cumulative">
                  {t({ en: 'Cumulative total', fr: 'Total cumulatif' })}: {formatCad(cumulativeTotal, lang)}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="investment-total-card">
        <h4>{t({ en: 'Grand total', fr: 'Total général' })}</h4>
        <TaxBreakdown subtotal={TOTAL_DEV} />
      </div>

      <div className="investment-tools">
        <h4>{t({ en: 'Developer tools (our side)', fr: 'Outils de développement (notre côté)' })}</h4>
        <p>
          {t({
            en: 'This project relies on Cursor IDE with the Ultra tier and high-volume AI tokens for architecture, code generation, documentation, and audits. These tool costs are borne by our team and absorbed into the quotation.',
            fr: 'Ce projet repose sur Cursor IDE avec le forfait Ultra et un volume élevé de jetons IA pour l\'architecture, la génération de code, la documentation et les audits. Ces coûts d\'outils sont assumés par notre équipe et absorbés dans la soumission.',
          })}
        </p>
        <div className="tools-grid">
          <div className="tool-card">
            <span className="tool-label">{t({ en: 'Tool', fr: 'Outil' })}</span>
            <span className="tool-value">Cursor Ultra</span>
          </div>
          <div className="tool-card">
            <span className="tool-label">{t({ en: 'Duration', fr: 'Durée' })}</span>
            <span className="tool-value">{t({ en: '~4–5 months', fr: '~4–5 mois' })}</span>
          </div>
          <div className="tool-card">
            <span className="tool-label">{t({ en: 'Est. cost (CAD)', fr: 'Coût est. (CAD)' })}</span>
            <span className="tool-value highlight">{t({ en: '~$1,200–1,500', fr: '~1 200–1 500 $' })}</span>
          </div>
        </div>
        <p className="tools-note">
          {t({
            en: 'Includes Ultra subscription (~$200 USD/mo) plus on-demand token usage for deep research, ADRs, compliance docs, and production-grade code. Transparent for client visibility — not billed separately.',
            fr: 'Inclut l\'abonnement Ultra (~200 $ USD/mois) plus l\'usage de jetons à la demande pour la recherche approfondie, les ADR, la documentation conformité et le code de production. Transparent pour le client — non facturé séparément.',
          })}
        </p>
      </div>
    </div>
  )
}

export { TOTAL_DEV, TOTAL_TAXES, calcTaxes }
