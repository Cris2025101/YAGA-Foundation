"use client"

import { useEffect, useState, useRef } from "react"

const stats = [
  { value: 500, suffix: "+", label: "Sailors Trained" },
  { value: 1000, suffix: "+", label: "Lives Touched Annually" },
  { value: 50, suffix: "+", label: "Expeditions Organized" },
  { value: 95, suffix: "%", label: "Satisfaction Rate" },
]

const beneficiaries = [
  "Young people from disadvantaged urban areas",
  "People facing financial hardship",
  "Youth with behavioral difficulties",
  "People with special educational needs",
  "Trauma survivors in recovery",
  "Teachers and caregivers recharging",
  "Families healing after crisis",
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <div ref={ref} className="font-serif text-3xl font-bold text-primary-foreground sm:text-5xl">
      {count}
      {suffix}
    </div>
  )
}

export function Impact() {
  return (
    <section id="impact" className="py-16 sm:py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-primary-foreground/70 mb-2 sm:mb-3">
            Our Impact
          </p>
          <h2 className="font-serif text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-balance">
            Every Wave Lifts Someone Up
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-primary-foreground/80 text-pretty">
            Your retreat funds life-changing programs for people who have reached their limits. 
            Every sail lifts someone who has lost their way.
          </p>
        </div>

        <div className="mt-10 sm:mt-16 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-primary-foreground/70">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-16 rounded-2xl bg-primary-foreground/10 p-5 sm:p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-2 items-start">
            <div>
              <h3 className="font-serif text-2xl font-bold sm:text-3xl">
                Real People. Real Impact.
              </h3>
              <p className="mt-4 text-primary-foreground/80 leading-relaxed">
                We do not just organize escapes — we create turning points. Every retreat is a 
                human-to-human experience that cultivates trust, healing, and clarity. 
                Your programs fund healing and leadership journeys for people 
                from vulnerable communities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Who we help:</h4>
              <ul className="space-y-3">
                {beneficiaries.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-primary-foreground/90">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg italic text-primary-foreground/80">
            &ldquo;This is not just an escape. It is purpose, not privilege. You rewrite lives — with wind, water, and heart.&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
