import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export interface InfraScenario {
  subscribers: number
  fargateTasks: string
  infraMin: number
  infraMax: number
}

/** Infrastructure estimates (CAD/month) — API load scales sub-linearly; video is off-path via 5centsCDN. */
export const infraScenarios: InfraScenario[] = [
  { subscribers: 100, fargateTasks: '2', infraMin: 278, infraMax: 298 },
  { subscribers: 200, fargateTasks: '2', infraMin: 282, infraMax: 302 },
  { subscribers: 300, fargateTasks: '2', infraMin: 285, infraMax: 310 },
  { subscribers: 400, fargateTasks: '2', infraMin: 288, infraMax: 315 },
  { subscribers: 500, fargateTasks: '2', infraMin: 290, infraMax: 318 },
  { subscribers: 600, fargateTasks: '2–3', infraMin: 298, infraMax: 328 },
  { subscribers: 700, fargateTasks: '2–3', infraMin: 302, infraMax: 332 },
  { subscribers: 800, fargateTasks: '2–3', infraMin: 308, infraMax: 338 },
  { subscribers: 900, fargateTasks: '2–3', infraMin: 312, infraMax: 345 },
  { subscribers: 1000, fargateTasks: '2–4', infraMin: 318, infraMax: 365 },
  { subscribers: 1100, fargateTasks: '2–4', infraMin: 322, infraMax: 370 },
  { subscribers: 1200, fargateTasks: '3–4', infraMin: 328, infraMax: 375 },
  { subscribers: 1300, fargateTasks: '3–4', infraMin: 332, infraMax: 382 },
  { subscribers: 1400, fargateTasks: '3–4', infraMin: 338, infraMax: 388 },
  { subscribers: 1500, fargateTasks: '3–4', infraMin: 342, infraMax: 395 },
]

const DEFAULT_SUB_PRICE = 4.99
const MIN_SUB_PRICE = 3.99
const MAX_SUB_PRICE = 19.99
const SLIDER_STEP = 0.5

/** Stripe domestic CAD: ~3.6% + $0.30 per charge (Quebec billing surcharge included). */
export function calcStripeFeePerSub(price: number) {
  return price * 0.036 + 0.3
}

function formatCad(amount: number, lang: 'en' | 'fr') {
  const formatted = Math.round(amount).toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA')
  return lang === 'fr' ? `${formatted} $` : `$${formatted}`
}

function formatRange(min: number, max: number, lang: 'en' | 'fr') {
  return `${formatCad(min, lang)}–${formatCad(max, lang)}`
}

function formatPrice(price: number, lang: 'en' | 'fr') {
  return lang === 'fr'
    ? `${price.toFixed(2).replace('.', ',')} $`
    : `$${price.toFixed(2)}`
}

export function InfraScaleScenarios() {
  const { lang, t } = useLanguage()
  const [subPrice, setSubPrice] = useState(DEFAULT_SUB_PRICE)
  const stripePerSub = calcStripeFeePerSub(subPrice)

  return (
    <div className="infra-scale">
      <div className="price-slider-section">
        <div className="price-slider-header">
          <label htmlFor="sub-price-slider">
            {t({ en: 'Subscription price', fr: 'Prix d\'abonnement' })}
          </label>
          <span className="price-slider-value">{formatPrice(subPrice, lang)} / {t({ en: 'month', fr: 'mois' })}</span>
        </div>
        <input
          id="sub-price-slider"
          type="range"
          className="price-slider"
          min={MIN_SUB_PRICE}
          max={MAX_SUB_PRICE}
          step={SLIDER_STEP}
          value={subPrice}
          onChange={(e) => setSubPrice(parseFloat(e.target.value))}
        />
        <div className="price-slider-labels">
          <span>{formatPrice(MIN_SUB_PRICE, lang)}</span>
          <span>{formatPrice(DEFAULT_SUB_PRICE, lang)}</span>
          <span>{formatPrice(MAX_SUB_PRICE, lang)}</span>
        </div>
        <p className="price-slider-hint">
          {t({
            en: 'Drag the slider to simulate different subscription prices and see the impact on revenue, fees, and net income.',
            fr: 'Faites glisser le curseur pour simuler différents prix d\'abonnement et voir l\'impact sur les revenus, les frais et le revenu net.',
          })}
        </p>
      </div>

      <div className="infra-scale-header">
        <h4>{t({ en: 'Revenue by subscriber count', fr: 'Revenus selon le nombre d\'abonnés' })}</h4>
        <p>
          {t({
            en: `Projections at ${formatPrice(subPrice, lang)}/sub/month — Stripe ≈ ${formatPrice(stripePerSub, lang)}/sub.`,
            fr: `Projections à ${formatPrice(subPrice, lang)}/abonné/mois — Stripe ≈ ${formatPrice(stripePerSub, lang)}/abonné.`,
          })}
        </p>
      </div>

      <div className="infra-scale-table-wrap">
        <table className="infra-scale-table">
          <thead>
            <tr>
              <th>{t({ en: 'Subscribers', fr: 'Abonnés' })}</th>
              <th>{t({ en: 'Monthly revenue', fr: 'Revenu mensuel' })}</th>
              <th>{t({ en: 'Annual revenue', fr: 'Revenu annuel' })}</th>
              <th>{t({ en: 'Infra / month', fr: 'Infra / mois' })}</th>
              <th>{t({ en: 'Stripe / month', fr: 'Stripe / mois' })}</th>
              <th className="hide-mobile">{t({ en: 'Net / month', fr: 'Net / mois' })}</th>
            </tr>
          </thead>
          <tbody>
            {infraScenarios.map((row) => {
              const grossMonthly = row.subscribers * subPrice
              const grossAnnual = grossMonthly * 12
              const stripeMonthly = row.subscribers * stripePerSub
              const netMin = grossMonthly - row.infraMax - stripeMonthly
              const netMax = grossMonthly - row.infraMin - stripeMonthly

              return (
                <tr key={row.subscribers}>
                  <td>
                    <strong>{row.subscribers.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA')}</strong>
                  </td>
                  <td className="revenue-cell">{formatCad(grossMonthly, lang)}</td>
                  <td className="revenue-cell">{formatCad(grossAnnual, lang)}</td>
                  <td className="fee-cell">{formatRange(row.infraMin, row.infraMax, lang)}</td>
                  <td className="fee-cell">{formatCad(stripeMonthly, lang)}</td>
                  <td className="net-cell hide-mobile">{formatRange(netMin, netMax, lang)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="infra-scale-note">
        {t({
          en: 'Infrastructure estimates (AWS + Cloudflare + Sentry). Stripe at ~3.6% + $0.30 CAD per charge. 5centsCDN is separate. Net = revenue − infra − Stripe.',
          fr: 'Estimations infrastructure (AWS + Cloudflare + Sentry). Stripe à ~3,6 % + 0,30 $ CAD par transaction. 5centsCDN en sus. Net = revenu − infra − Stripe.',
        })}
      </p>
    </div>
  )
}

export function OperatingScenarios() {
  const { lang, t } = useLanguage()
  const subPrice = DEFAULT_SUB_PRICE
  const stripePerSub = calcStripeFeePerSub(subPrice)
  const highlights = [300, 500, 1000, 1500]

  return (
    <div className="operating-scenarios">
      <h4>{t({ en: 'Full operating picture', fr: 'Portrait complet d\'exploitation' })}</h4>
      <div className="scenario-cards">
        {highlights.map((subs) => {
          const scenario = infraScenarios.find((s) => s.subscribers === subs)!
          const midInfra = (scenario.infraMin + scenario.infraMax) / 2
          const gross = subs * subPrice
          const stripe = subs * stripePerSub
          const net = gross - stripe - midInfra
          const infraPct = (midInfra / gross) * 100

          return (
            <div key={subs} className="scenario-card">
              <div className="scenario-card-header">
                <span className="scenario-subs">
                  {subs.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA')}
                </span>
                <span className="scenario-label">{t({ en: 'subscribers', fr: 'abonnés' })}</span>
              </div>
              <div className="scenario-rows">
                <div className="scenario-row">
                  <span>{t({ en: 'Gross revenue', fr: 'Revenu brut' })}</span>
                  <span>{formatCad(gross, lang)}/mo</span>
                </div>
                <div className="scenario-row">
                  <span>{t({ en: 'Stripe fees', fr: 'Frais Stripe' })}</span>
                  <span>−{formatCad(stripe, lang)}</span>
                </div>
                <div className="scenario-row">
                  <span>{t({ en: 'Infrastructure', fr: 'Infrastructure' })}</span>
                  <span>−{formatCad(midInfra, lang)}</span>
                </div>
                <div className="scenario-row total">
                  <span>{t({ en: 'Net / month', fr: 'Net / mois' })}</span>
                  <span>{formatCad(net, lang)}</span>
                </div>
              </div>
              <span className="scenario-pct">
                {t({ en: 'Infra', fr: 'Infra' })} ≈ {infraPct.toFixed(1)} % {t({ en: 'of gross', fr: 'du brut' })}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
