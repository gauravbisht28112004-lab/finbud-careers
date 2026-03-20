import { ArrowLeft, Briefcase, Building2, MapPin } from 'lucide-react'
import ResumeUpload from '../ui/ResumeUpload'
import StepButton from '../ui/StepButton'
import InputField from '../ui/InputField'

// ✅ PRODUCTION API URL — points to Render backend
const API_URL = "https://finbud-hiring-backend.onrender.com/api"

export default function ApplicationForm({ selectedPosition, form, onChangeField, onPrev, setForm }) {

  const handleSubmit = async () => {
    try {
      if (!form.resume) {
        alert("Please upload your resume first")
        return
      }

      if (!form.fullName || !form.email || !form.phone) {
        alert("Please fill in your name, email and phone number")
        return
      }

      const formData = new FormData()
      formData.append("fullName", form.fullName)
      formData.append("email", form.email)
      formData.append("phone", form.phone)
      formData.append("selectedRole", form.selectedRole)
      formData.append("experience", form.experience)
      formData.append("currentLocation", form.currentLocation)
      formData.append("qualification", form.qualification)
      formData.append("coverLetter", form.coverLetter)
      formData.append("resume", form.resume)

      const response = await fetch(`${API_URL}/applications`, {
        method: "POST",
        body: formData
      })

      if (!response.ok) {
        const err = await response.text()
        console.error("Submit error:", err)
        alert("Submission failed. Please try again.")
        return
      }

      alert("Application submitted successfully! We will be in touch soon.")

      setForm({
        fullName: "",
        email: "",
        phone: "",
        selectedRole: "",
        experience: "",
        currentLocation: "",
        qualification: "",
        coverLetter: "",
        resume: null,
        resumeName: ""
      })

    } catch (error) {
      console.error("ERROR:", error)
      alert("Something went wrong. Please check your connection and try again.")
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">

      {/* LEFT PANEL */}
      <div className="rounded-[32px] bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8">
        <p className="text-sm font-medium text-emerald-700">Selected Position</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900">{selectedPosition.title}</h2>

        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            {selectedPosition.team}
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {selectedPosition.location}
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            {selectedPosition.type}
          </div>
        </div>

        <p className="mt-5 text-sm leading-7 text-slate-600">{selectedPosition.summary}</p>
      </div>

      {/* RIGHT FORM */}
      <div className="rounded-[32px] bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8">

        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-700">Application Form</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">Submit your details</h2>
          </div>
          <StepButton onClick={onPrev} variant="secondary">
            <ArrowLeft className="h-4 w-4" />
            Back
          </StepButton>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <InputField label="Full Name" value={form.fullName} onChange={onChangeField('fullName')} />
          <InputField label="Email Address" value={form.email} onChange={onChangeField('email')} />
          <InputField label="Phone Number" value={form.phone} onChange={onChangeField('phone')} />
          <InputField label="Position Applied" value={form.selectedRole} onChange={onChangeField('selectedRole')} />

          <select
            value={form.experience}
            onChange={onChangeField('experience')}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500"
          >
            <option value="">Select experience</option>
            <option value="0-1 year / Fresher">0-1 year / Fresher</option>
            <option value="1-2 years">1-2 years</option>
            <option value="2-3 years">2-3 years</option>
            <option value="4+ years">4+ years</option>
          </select>

          <InputField label="Current Location" value={form.currentLocation} onChange={onChangeField('currentLocation')} />
        </div>

        <div className="mt-4">
          <select
            value={form.qualification}
            onChange={onChangeField('qualification')}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500"
          >
            <option value="">Select qualification</option>
            <option value="10th Pass">10th Pass</option>
            <option value="12th Pass">12th Pass</option>
            <option value="Graduation">Graduation</option>
            <option value="Post Graduation">Post Graduation</option>
          </select>
        </div>

        <div className="mt-4">
          <InputField textarea label="Short Introduction" value={form.coverLetter} onChange={onChangeField('coverLetter')} />
        </div>

        <div className="mt-4">
          <ResumeUpload
            resumeName={form.resumeName}
            onFileChange={(file) => {
              setForm(prev => ({ ...prev, resume: file, resumeName: file.name }))
            }}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <StepButton onClick={handleSubmit}>
            Submit Application
          </StepButton>
        </div>

      </div>
    </section>
  )
}