import { useState } from 'react'
import Header from './components/layout/Header'
import PageContainer from './components/layout/PageContainer'
import CareersHero from './components/sections/CareersHero'
import AboutFinbud from './components/sections/AboutFinbud'
import OpenPositions from './components/sections/OpenPositions'
import ApplicationForm from './components/sections/ApplicationForm'
import { positions } from './data/positions'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  selectedRole: 'Financial Analyst',
  experience: '',
  currentLocation: '',
  linkedin: '',
  coverLetter: '',
  resumeName: 'Resume.pdf',
}

export default function App() {
  const [step, setStep] = useState(1)
  const [selectedPosition, setSelectedPosition] = useState(positions[0])
  const [form, setForm] = useState(initialForm)

  const next = () => setStep((currentStep) => Math.min(3, currentStep + 1))
  const prev = () => setStep((currentStep) => Math.max(1, currentStep - 1))

  const updateField = (key) => (event) => {
    setForm((prevForm) => ({ ...prevForm, [key]: event.target.value }))
  }

  const handleSelectPosition = (position) => {
    setSelectedPosition(position)
    setForm((prevForm) => ({ ...prevForm, selectedRole: position.title }))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <PageContainer>
        <Header step={step} totalSteps={3} />

        <CareersHero step={step} totalSteps={3} />

        {step === 1 && <AboutFinbud onNext={next} />}

        {step === 2 && (
          <OpenPositions
            positions={positions}
            selectedPosition={selectedPosition}
            onSelectPosition={handleSelectPosition}
            onNext={next}
            onPrev={prev}
          />
        )}

        {step === 3 && (
          <ApplicationForm
            selectedPosition={selectedPosition}
            form={form}
            onChangeField={updateField}
            onPrev={prev}
          />
        )}
      </PageContainer>
    </div>
  )
}