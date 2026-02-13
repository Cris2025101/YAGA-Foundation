import { Wind, Brain, Users, Smartphone, Shield } from "lucide-react"

const reasons = [
  {
    number: "01",
    icon: Wind,
    title: "Nature Clears the Noise",
    description: "Nature brings clarity and builds a fresh perspective on life.",
  },
  {
    number: "02",
    icon: Brain,
    title: "Real Challenges Reveal Real Leaders",
    description: "Authentic situations bring out true leadership qualities.",
  },
  {
    number: "03",
    icon: Users,
    title: "Every Voice Matters",
    description: "Hierarchies disappear — everyone is equal on board a vessel.",
  },
  {
    number: "04",
    icon: Smartphone,
    title: "Tech-Free Space",
    description: "Digital disconnection invites deep reflection and presence.",
  },
  {
    number: "05",
    icon: Shield,
    title: "Shared Experience Builds Trust",
    description: "Shared adventures forge bonds and develop lasting skills.",
  },
]

export function WhySailing() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-accent mb-2 sm:mb-3">
              Why Sailing?
            </p>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              More Than a Journey at Sea
            </h2>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-muted-foreground text-pretty">
              Sailing is one of the cleanest ways to travel. Wind replaces fuel, nature replaces 
              noise, and every mile traveled leaves almost no trace behind. But the real impact 
              is not just environmental — it is human.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              On the water, stress levels drop, clarity increases, and the mind resets. 
              Nature becomes therapy. Silence becomes wisdom. Community becomes medicine.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {reasons.map((reason) => (
              <div
                key={reason.number}
                className="flex gap-3 sm:gap-4 rounded-xl border border-border bg-card p-4 sm:p-6 transition-all hover:shadow-md hover:border-primary/30"
              >
                <div className="flex-shrink-0">
                  <span className="font-serif text-xl sm:text-2xl font-bold text-primary/30">
                    {reason.number}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 sm:mb-2">
                    <reason.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    <h3 className="font-semibold text-sm sm:text-base text-foreground">{reason.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-16 rounded-2xl bg-muted p-5 sm:p-8 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground mb-2">
            All experiences are guided by ISSA certified instructors
          </p>
          <p className="text-foreground font-medium">
            Ensuring international safety and seamanship standards throughout your journey.
          </p>
        </div>
      </div>
    </section>
  )
}
