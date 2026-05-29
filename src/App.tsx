import { useState } from 'react'
import { planSteps } from './data/planData'
import { LanguageProvider } from './context/LanguageContext'
import { Sidebar, StepNavigation, ProgressBar } from './components/Sidebar'
import { StepView } from './components/StepView'
import './index.css'

function AppContent() {
  const [currentStep, setCurrentStep] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const step = planSteps[currentStep]

  return (
    <div className="app">
      <Sidebar
        currentStep={currentStep}
        onStepChange={setCurrentStep}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <main className="main-content">
        <ProgressBar currentStep={currentStep} />
        <StepView step={step} key={step.id} />
        <StepNavigation currentStep={currentStep} onStepChange={setCurrentStep} />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}
