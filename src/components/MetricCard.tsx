import { useLanguage } from '../context/LanguageContext'
import type { Metric } from '../types/plan'

export function MetricCard({ metric }: { metric: Metric }) {
  const { t } = useLanguage()

  return (
    <div className={`metric-card${metric.highlight ? ' highlight' : ''}`}>
      <span className="metric-label">{t(metric.label)}</span>
      <span className="metric-value">{t(metric.value)}</span>
    </div>
  )
}
