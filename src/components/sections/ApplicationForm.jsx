import { ArrowLeft, Briefcase, Building2, MapPin } from 'lucide-react'
import ResumeUpload from '../ui/ResumeUpload'
import StepButton from '../ui/StepButton'
import InputField from '../ui/InputField'

export default function ApplicationForm({ selectedPosition, form, onChangeField, onPrev }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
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
          <InputField
            label="Full Name"
            value={form.fullName}
            onChange={onChangeField('fullName')}
            placeholder="Enter your full name"
          />

          <InputField
            label="Email Address"
            value={form.email}
            onChange={onChangeField('email')}
            placeholder="Enter your email"
          />

          <InputField
            label="Phone Number"
            value={form.phone}
            onChange={onChangeField('phone')}
            placeholder="Enter your phone number"
          />

          <InputField
            label="Position Applied"
            value={form.selectedRole}
            onChange={onChangeField('selectedRole')}
            placeholder="Selected role"
          />

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Years of Experience
            </span>
            <select
              value={form.experience}
              onChange={onChangeField('experience')}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            >
              <option value="">Select experience</option>
              <option value="0-1 year / Fresher">0-1 year / Fresher</option>
              <option value="1-2 years">1-2 years</option>
              <option value="2-3 years">2-3 years</option>
              <option value="4+ years">4+ years</option>
            </select>
          </label>

          <InputField
            label="Current Location"
            value={form.currentLocation}
            onChange={onChangeField('currentLocation')}
            placeholder="Enter your city"
          />
        </div>

        <div className="mt-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Qualification
            </span>
            <select
              value={form.qualification}
              onChange={onChangeField('qualification')}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            >
              <option value="">Select qualification</option>
              <option value="10th Pass">10th Pass</option>
              <option value="12th Pass">12th Pass</option>
              <option value="Graduation">Graduation</option>
              <option value="Post Graduation">Post Graduation</option>
            </select>
          </label>
        </div>

        <div className="mt-4">
          <InputField
            textarea
            label="Short Introduction"
            value={form.coverLetter}
            onChange={onChangeField('coverLetter')}
            placeholder="Write a few lines about yourself and why you are a good fit."
          />
        </div>

        <div className="mt-4">
          <ResumeUpload resumeName={form.resumeName} />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <StepButton variant="secondary">
            Save Draft
          </StepButton>

          <StepButton>
            Submit Application
          </StepButton>
        </div>
      </div>
    </section>
  )
}