import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Briefcase, GraduationCap, Heart } from "lucide-react"

const programs = [
  {
    id: "youth",
    icon: Users,
    title: "Youth Leadership",
    subtitle: "Program for young people ages 14-24",
    description:
      "7-day educational expeditions that transform young people into leaders. We develop autonomy, confidence, teamwork, and communication skills through hands-on sailing.",
    features: [
      "Practical and theoretical sailing",
      "Route planning and navigation",
      "Personal development and leadership",
      "ISSA certification included",
    ],
    image: "/images/youth-sailing.jpg",
    cta: "Learn More",
  },
  {
    id: "corporate",
    icon: Briefcase,
    title: "Corporate Retreats",
    subtitle: "Programs for teams and leaders",
    description:
      "Transformative retreats for corporate teams combining wellness, leadership, and social impact. Aligned with ESRS standards for ESG reporting.",
    features: [
      "Authentic team building",
      "Leadership under pressure",
      "Mindfulness and recovery",
      "ESG/ESRS Reporting Ready",
    ],
    image: "/images/corporate-retreat.jpg",
    cta: "Request a Quote",
  },
  {
    id: "certification",
    icon: GraduationCap,
    title: "ISSA Certifications",
    subtitle: "International qualifications",
    description:
      "ISSA-accredited courses for all levels: Competent Crew, Inshore Sailing Skipper, and VHF/SRC. Internationally recognized certifications.",
    features: [
      "Competent Crew",
      "Inshore Sailing License",
      "VHF Maritime Radio",
      "ISSA Certified Instructors",
    ],
    image: "/images/issa-training.jpg",
    cta: "View Courses",
  },
  {
    id: "social",
    icon: Heart,
    title: "Social Impact",
    subtitle: "Programs for vulnerable communities",
    description:
      "Free programs for young people from disadvantaged backgrounds, with behavioral difficulties, or special educational needs. Every wave lifts someone up.",
    features: [
      "Youth from disadvantaged areas",
      "People facing financial hardship",
      "Special educational needs",
      "Recovery and therapy programs",
    ],
    image: "/images/social-impact.jpg",
    cta: "Support the Cause",
  },
]

export function Programs() {
  return (
    <section id="programs" className="py-16 sm:py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-accent mb-2 sm:mb-3">
            Our Programs
          </p>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Experiences That Transform
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-muted-foreground text-pretty">
            From youth programs to corporate retreats, every YAGA experience is designed 
            to generate authentic transformation and lasting impact.
          </p>
        </div>

        <div className="mt-10 sm:mt-16 space-y-10 sm:space-y-16">
          {programs.map((program, index) => (
            <div
              key={program.id}
              className={`flex flex-col gap-6 sm:gap-8 lg:gap-16 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl">
                  <Image
                    src={program.image || "/placeholder.svg"}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-primary/10">
                    <program.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-accent">{program.subtitle}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground sm:text-3xl">
                  {program.title}
                </h3>
                <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">{program.description}</p>
                <ul className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 sm:mt-8">
                  <Button asChild>
                    <Link href="#contact">
                      {program.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
