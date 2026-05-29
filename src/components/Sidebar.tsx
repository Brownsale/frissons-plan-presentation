import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { planSteps } from '../data/planData'
import { LanguageToggle } from './LanguageToggle'

interface SidebarProps {
  currentStep: number
  onStepChange: (index: number) => void
  isOpen: boolean
  onToggle: () => void
}

export function Sidebar({ currentStep, onStepChange, isOpen, onToggle }: SidebarProps) {
  const { t } = useLanguage()

  return (
    <>
      <button
        type="button"
        className="mobile-nav-toggle"
        onClick={onToggle}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {isOpen && <div className="sidebar-overlay" onClick={onToggle} aria-hidden="true" />}

      <aside className={`sidebar${isOpen ? ' open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">▶</div>
          <div>
            <strong>Frissons TV</strong>
            <span>{t({ en: 'Development Plan', fr: 'Plan de développement' })}</span>
          </div>
        </div>

        <LanguageToggle />

        <nav className="step-nav">
          <span className="nav-label">{t({ en: 'Steps', fr: 'Étapes' })}</span>
          <ol>
            {planSteps.map((step, index) => (
              <li key={step.id}>
                <button
                  type="button"
                  className={index === currentStep ? 'active' : ''}
                  onClick={() => {
                    onStepChange(index)
                    onToggle()
                  }}
                >
                  <span className="nav-icon">{step.icon}</span>
                  <span className="nav-text">{t(step.title)}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
    </>
  )
}

interface StepNavigationProps {
  currentStep: number
  onStepChange: (index: number) => void
}

export function StepNavigation({ currentStep, onStepChange }: StepNavigationProps) {
  const { t } = useLanguage()
  const total = planSteps.length
  const prev = currentStep > 0 ? currentStep - 1 : null
  const next = currentStep < total - 1 ? currentStep + 1 : null

  return (
    <div className="step-navigation">
      <button
        type="button"
        className="nav-btn prev"
        disabled={prev === null}
        onClick={() => prev !== null && onStepChange(prev)}
      >
        <ChevronLeft size={18} />
        {prev !== null ? t(planSteps[prev].title) : t({ en: 'Previous', fr: 'Précédent' })}
      </button>

      <span className="nav-counter">
        {currentStep + 1} / {total}
      </span>

      <button
        type="button"
        className="nav-btn next"
        disabled={next === null}
        onClick={() => next !== null && onStepChange(next)}
      >
        {next !== null ? t(planSteps[next].title) : t({ en: 'Next', fr: 'Suivant' })}
        <ChevronRight size={18} />
      </button>
    </div>
  )
}

export function ProgressBar({ currentStep }: { currentStep: number }) {
  const progress = ((currentStep + 1) / planSteps.length) * 100

  return (
    <div className="progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress-fill" style={{ width: `${progress}%` }} />
    </div>
  )
}
