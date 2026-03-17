import { Briefcase, Building2, CheckCircle2, Users, ArrowRight } from 'lucide-react'
import InfoCard from '../ui/InfoCard'
import StepButton from '../ui/StepButton'

export default function AboutFinbud({ onNext }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[32px] bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8">
        <p className="text-sm font-medium text-emerald-700">About Finbud</p>

        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          A trusted financial company focused on growth, clarity, and modern solutions.
        </h2>

        <p className="mt-4 text-base leading-8 text-slate-600">
          Finbud Financial helps people and businesses make smarter financial decisions
          through strong analysis, streamlined operations, and modern financial services.
          We believe in building a team that is thoughtful, skilled, and excited to solve
          real finance problems.
        </p>

        <p className="mt-4 text-base leading-8 text-slate-600">
          Our work culture is collaborative, professional, and growth-driven. We are
          hiring people who want to learn fast, contribute with ownership, and create
          impact in finance and operations.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <InfoCard
            icon={Users}
            title="People First"
            text="Supportive team culture with room to learn and grow."
          />
          <InfoCard
            icon={Building2}
            title="Finance Focus"
            text="Work on meaningful financial and operational problems."
          />
          <InfoCard
            icon={Briefcase}
            title="Career Growth"
            text="Clear opportunities to build long-term professional value."
          />
        </div>
      </div>

      <div className="rounded-[32px] bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8">
        <p className="text-sm font-medium text-emerald-700">Why work with us</p>

        <h3 className="mt-2 text-2xl font-semibold text-slate-900">
          Simple, professional, and purpose-driven.
        </h3>

        <div className="mt-6 space-y-4">
          {[
            'Collaborative team environment',
            'Real impact in financial workflows',
            'Learning-focused work culture',
            'Clean and transparent hiring process',
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4 ring-1 ring-slate-200"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-medium text-slate-700">{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <StepButton onClick={onNext}>
            View Open Positions
            <ArrowRight className="h-4 w-4" />
          </StepButton>
        </div>
      </div>
    </section>
  )
}