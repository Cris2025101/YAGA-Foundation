import { Compass, Heart, Users, Award } from "lucide-react"

const values = [
  {
    icon: Compass,
    title: "Adventure with Purpose",
    description:
      "We use sailing as a tool for personal development, providing real experiences that build character and skills.",
  },
  {
    icon: Heart,
    title: "Social Inclusion",
    description:
      "We believe in equal opportunities. We provide access to programs for young people from disadvantaged or vulnerable backgrounds.",
  },
  {
    icon: Users,
    title: "Authentic Leadership",
    description:
      "We develop leaders through hands-on experiences that cultivate confidence, communication, and responsibility.",
  },
  {
    icon: Award,
    title: "Certified Excellence",
    description:
      "As an ISSA partner, we offer internationally recognized certifications in sailing and maritime communications.",
  },
]

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">
            About Us
          </p>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Motivating Young People Through Sailing
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-muted-foreground text-pretty">
            YAGA Foundation is a non-profit organization that uses sailing and experiential 
            learning to develop young people and adults through leadership, resilience, 
            communication, and emotional wellbeing programs.
          </p>
        </div>

        <div className="mx-auto mt-10 sm:mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-4 sm:gap-8 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="relative flex flex-col gap-3 sm:gap-4 rounded-2xl border border-border bg-card p-5 sm:p-8 transition-all hover:shadow-lg hover:border-primary/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-16 rounded-2xl bg-muted p-5 sm:p-8 lg:p-12">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <h3 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                Our Mission
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                We provide access to modern, safe, and transformative educational experiences at sea — 
                for all young people, including those from disadvantaged or vulnerable backgrounds. Through our 
                programs, our sailors return to their schools and communities with increased motivation, 
                confidence, leadership and communication skills, and a fresh perspective on 
                their self-worth and abilities.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-xl bg-card p-4 sm:p-6 text-center">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">14-24</p>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">Age range - youth</p>
              </div>
              <div className="rounded-xl bg-card p-4 sm:p-6 text-center">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">7 days</p>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">Expeditions</p>
              </div>
              <div className="rounded-xl bg-card p-4 sm:p-6 text-center">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">ISSA</p>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">Certifications</p>
              </div>
              <div className="rounded-xl bg-card p-4 sm:p-6 text-center">
                <p className="font-serif text-xl sm:text-3xl font-bold text-primary">Mediterranean</p>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">Sailing location</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
