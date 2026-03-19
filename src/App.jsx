import { useState } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'

import AdminLogin from "./components/sections/AdminLogin"
import Header from './components/layout/Header'
import PageContainer from './components/layout/PageContainer'
import CareersHero from './components/sections/CareersHero'
import AboutFinbud from './components/sections/AboutFinbud'
import OpenPositions from './components/sections/OpenPositions'
import ApplicationForm from './components/sections/ApplicationForm'
import AdminDashboard from './components/sections/AdminDashboard'

import { positions } from './data/positions'

// ✅ PROTECTED ROUTE
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("admin-token")

  return token ? children : <Navigate to="/admin/login" />
}

// ✅ INITIAL FORM STATE
const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  selectedRole: 'Financial Analyst',
  experience: '',
  currentLocation: '',
  linkedin: '',
  coverLetter: '',
  resume: null,
  resumeName: '',
}

// ✅ CAREERS PAGE
function CareersPage() {

  const [step, setStep] = useState(1)
  const [selectedPosition, setSelectedPosition] = useState(positions[0])
  const [form, setForm] = useState(initialForm)

  const next = () => setStep((s) => Math.min(3, s + 1))
  const prev = () => setStep((s) => Math.max(1, s - 1))

  const updateField = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }))
  }

  const handleSelectPosition = (position) => {
    setSelectedPosition(position)
    setForm((prev) => ({
      ...prev,
      selectedRole: position.title
    }))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* ❌ REMOVE THIS BUTTON (IMPORTANT) */}
      {/* <Link to="/admin">Go to Admin</Link> */}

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
            setForm={setForm}
            onChangeField={updateField}
            onPrev={prev}
          />
        )}

      </PageContainer>
    </div>
  )
}

// ✅ ADMIN PAGE WRAPPER
function AdminPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">

      <div className="mb-4">
        <Link to="/" className="text-blue-600 underline">
          ← Back to Careers
        </Link>
      </div>

      <AdminDashboard />
    </div>
  )
}

// ✅ MAIN APP
export default function App() {
  return (
    <Routes>

      <Route path="/" element={<CareersPage />} />

      {/* 🔐 PROTECTED ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminPage />
          </ProtectedRoute>
        }
      />

      <Route path="/admin/login" element={<AdminLogin />} />

    </Routes>
  )
}