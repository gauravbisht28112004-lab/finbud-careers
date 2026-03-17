import { ArrowLeft, ArrowRight } from 'lucide-react'
import PositionCard from '../ui/PositionCard'
import StepButton from '../ui/StepButton'

export default function OpenPositions({ positions, selectedPosition, onSelectPosition, onNext, onPrev }) {
  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Open Positions</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Choose a role to apply for</h2>
          <p className="mt-2 text-sm text-slate-600">Select one position and continue to the application form.</p>
        </div>
        <StepButton onClick={onPrev} variant="secondary">
          <ArrowLeft className="h-4 w-4" />
          Back
        </StepButton>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {positions.map((position) => (
          <PositionCard
            key={position.title}
            position={position}
            active={selectedPosition.title === position.title}
            onClick={() => onSelectPosition(position)}
          />
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <StepButton onClick={onNext}>
          Continue to Form
          <ArrowRight className="h-4 w-4" />
        </StepButton>
      </div>
    </section>
  )
}
