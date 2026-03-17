import { useEffect, useState } from 'react'

const heroImages = [
  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80',
]

export default function CareersHero({ step = 1, totalSteps = 3 }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const progressWidth = `${(step / totalSteps) * 100}%`

  return (
    <section className="mb-6 overflow-hidden rounded-[36px]">
      <div className="relative h-[260px] sm:h-[320px] lg:h-[360px]">
        {heroImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt="background"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.82)_0%,rgba(2,6,23,0.58)_45%,rgba(5,150,105,0.35)_100%)]" />

        <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur">
              Finbud Financial Careers
            </span>

            <div className="rounded-[24px] border border-white/10 bg-white/10 px-4 py-4 text-white backdrop-blur">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-white/80">Application flow</span>
                <span className="font-semibold">
                  Step {step} of {totalSteps}
                </span>
              </div>

              <div className="mt-3 h-2 w-40 rounded-full bg-white/20">
                <div
                  className="h-2 rounded-full bg-white transition-all duration-500"
                  style={{ width: progressWidth }}
                />
              </div>
            </div>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-6xl">
              Join Finbud and build the future of finance.
            </h1>

            <p className="mt-4 text-base text-white/85 sm:text-lg">
              " Build your future. Shape our success "
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}