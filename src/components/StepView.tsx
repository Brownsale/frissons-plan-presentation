import { useLanguage } from '../context/LanguageContext'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { HighLevelArchitecture } from './HighLevelArchitecture'
import { InfraScaleScenarios, OperatingScenarios } from './InfraScaleScenarios'
import { InvestmentSchedule } from './InvestmentSchedule'
import { DataTable } from './DataTable'
import { MetricCard } from './MetricCard'
import { PhaseTimeline } from './PhaseTimeline'
import type { ContentBlock, PlanStep } from '../types/plan'

function ContentRenderer({ block }: { block: ContentBlock }) {
  const { t } = useLanguage()

  switch (block.type) {
    case 'text':
      return <p className="content-text">{t(block.content)}</p>
    case 'list':
      return (
        <ul className="content-list">
          {block.items.map((item, i) => (
            <li key={i}>{t(item)}</li>
          ))}
        </ul>
      )
    case 'table':
      return <DataTable block={block} />
    case 'callout':
      return (
        <div className={`callout${block.variant ? ` callout-${block.variant}` : ''}`}>
          {block.title && <strong>{t(block.title)}</strong>}
          <p>{t(block.content)}</p>
        </div>
      )
    case 'architecture':
      return <ArchitectureDiagram />
    case 'hla-architecture':
      return <HighLevelArchitecture />
    case 'infra-scale':
      return <InfraScaleScenarios />
    case 'operating-scenarios':
      return <OperatingScenarios />
    case 'investment-schedule':
      return <InvestmentSchedule />
    default:
      return null
  }
}

interface StepViewProps {
  step: PlanStep
}

export function StepView({ step }: StepViewProps) {
  const { t } = useLanguage()

  return (
    <article className="step-view">
      <header className="step-header">
        <span className="step-icon" aria-hidden="true">{step.icon}</span>
        <div>
          <h1>{t(step.title)}</h1>
          <p className="step-subtitle">{t(step.subtitle)}</p>
          {step.eta && (
            <span className="step-eta-badge">
              ⏱ {t(step.eta)}
            </span>
          )}
        </div>
      </header>

      {step.metrics && step.metrics.length > 0 && (
        <div className="metrics-grid">
          {step.metrics.map((metric, i) => (
            <MetricCard key={i} metric={metric} />
          ))}
        </div>
      )}

      {step.subSteps && step.subSteps.length > 0 && (
        <section className="substeps-section">
          <h3>{t({ en: 'Project phases', fr: 'Phases du projet' })}</h3>
          <PhaseTimeline subSteps={step.subSteps} />
        </section>
      )}

      <div className="step-content">
        {step.blocks.map((block, i) => (
          <ContentRenderer key={i} block={block} />
        ))}
      </div>
    </article>
  )
}
