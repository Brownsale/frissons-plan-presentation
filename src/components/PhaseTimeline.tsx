import { useLanguage } from '../context/LanguageContext'
import type { SubStep } from '../types/plan'

interface PhaseTimelineProps {
  subSteps: SubStep[]
  activeSubStep?: string
  onSubStepClick?: (id: string) => void
}

export function PhaseTimeline({ subSteps, activeSubStep, onSubStepClick }: PhaseTimelineProps) {
  const { t } = useLanguage()

  return (
    <div className="phase-timeline">
      {subSteps.map((step, index) => (
        <div
          key={step.id}
          className={`phase-item${activeSubStep === step.id ? ' active' : ''}`}
          onClick={() => onSubStepClick?.(step.id)}
          role={onSubStepClick ? 'button' : undefined}
          tabIndex={onSubStepClick ? 0 : undefined}
        >
          <div className="phase-marker">
            <span className="phase-number">{index + 1}</span>
            {index < subSteps.length - 1 && <span className="phase-line" />}
          </div>
          <div className="phase-content">
            <div className="phase-header">
              <h4>{t(step.title)}</h4>
              {step.eta && <span className="phase-eta">{t(step.eta)}</span>}
            </div>
            {step.description && <p>{t(step.description)}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
