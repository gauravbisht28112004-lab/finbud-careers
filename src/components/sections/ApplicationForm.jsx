import { ArrowLeft, Briefcase, Building2, MapPin } from 'lucide-react'
import ResumeUpload from '../ui/ResumeUpload'
import StepButton from '../ui/StepButton'
import InputField from '../ui/InputField'

export default function ApplicationForm({ selectedPosition, form, onChangeField, onPrev, setForm }) {

  // ✅ HANDLE SUBMIT
  const handleSubmit = async () => {
    try {
      console.log("Submitting form:", form)
      console.log("Resume file:", form.resume)

      // ❌ STOP if file missing
      if (!form.resume) {
        alert("Please upload resume first")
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

      // ✅ IMPORTANT: FILE
      formData.append("resume", form.resume)

      // 🔥 DEBUG: check FormData
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1])
      }

      const response = await fetch("http://localhost:8080/api/applications", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      console.log("Response:", data)

      alert("Application submitted successfully!")

      // ✅ RESET FORM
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
      alert("Something went wrong")
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">

      {/* LEFT PANEL */}
      <div className="rounded-[32px] bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8">
        <p className="text-sm font-medium text-emerald-700">Selected Position</p>

        <h2 className="mt-2 text-2xl font-semibold text-slate-900">
          {selectedPosition.title}
        </h2>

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

        <p className="mt-5 text-sm leading-7 text-slate-600">
          {selectedPosition.summary}
        </p>
      </div>

      {/* RIGHT FORM */}
      <div className="rounded-[32px] bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8">

        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-700">Application Form</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">
              Submit your details
            </h2>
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

          <select value={form.experience} onChange={onChangeField('experience')}>
            <option value="">Select experience</option>
            <option value="0-1 year / Fresher">0-1 year / Fresher</option>
            <option value="1-2 years">1-2 years</option>
            <option value="2-3 years">2-3 years</option>
            <option value="4+ years">4+ years</option>
          </select>

          <InputField label="Current Location" value={form.currentLocation} onChange={onChangeField('currentLocation')} />
        </div>

        <div className="mt-4">
          <select value={form.qualification} onChange={onChangeField('qualification')}>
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

        {/* ✅ FILE UPLOAD */}
        <div className="mt-4">
          <ResumeUpload
            resumeName={form.resumeName}
            onFileChange={(file) => {
              console.log("File received in parent:", file)

              // ✅ SAFE STATE UPDATE (IMPORTANT FIX)
              setForm(prev => ({
                ...prev,
                resume: file,
                resumeName: file.name
              }))
            }}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <StepButton variant="secondary">
            Save Draft
          </StepButton>

          <StepButton onClick={handleSubmit}>
            Submit Application
          </StepButton>
        </div>

      </div>
    </section>
  )
}