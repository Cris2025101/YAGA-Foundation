import { Shield, Award, Globe, Users } from "lucide-react"

const partners = [
  {
    name: "ISSA",
    description: "International Sailing Schools Association",
    icon: Award,
  },
  {
    name: "UCaptain",
    description: "Academy of Skippers Partner",
    icon: Globe,
  },
  {
    name: "North Sailing Federation",
    description: "Sailing Federation",
    icon: Shield,
  },
  {
    name: "World Wide Tours Ltd",
    description: "Yacht Booking Agency Partner",
    icon: Users,
  },
]

const certifications = [
  "ISSA Competent Crew",
  "ISSA Inshore Sailing License",
  "VHF Maritime Radio (SRC)",
  "International Certificate of Competence (ICC)",
]

export function Partners() {
  return (
    <section id="partners" className="py-16 sm:py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-accent mb-2 sm:mb-3">
            Partners & Certifications
          </p>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            International Standards of Excellence
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-muted-foreground text-pretty">
            We collaborate with top organizations and offer internationally recognized certifications 
            to ensure the highest quality of our programs.
          </p>
        </div>

        <div className="mt-10 sm:mt-16 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col items-center text-center rounded-xl sm:rounded-2xl border border-border bg-card p-4 sm:p-6 transition-all hover:shadow-lg hover:border-primary/30"
            >
              <div className="flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-lg sm:rounded-xl bg-primary/10 mb-3 sm:mb-4">
                <partner.icon className="h-5 w-5 sm:h-7 sm:w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-sm sm:text-base text-foreground">{partner.name}</h3>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{partner.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-16 rounded-2xl bg-card border border-border p-5 sm:p-8 lg:p-12">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 items-center">
            <div>
              <h3 className="font-serif text-xl font-bold text-foreground sm:text-3xl">
                Available Certifications
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                YAGA Foundation offers ISSA-accredited courses through our certified instructors, 
                in partnership with a licensed ISSA training center. Official certificates and licenses 
                are issued according to international standards.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                Led by Cristian Negoiu, ISSA certified instructor and professional skipper.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-2 sm:gap-3 rounded-lg bg-muted p-3 sm:p-4"
                >
                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            ISSA operates within unified European and international standards, contributing 
            to European Commission projects for harmonizing skipper training in 
            the Mediterranean region and beyond.
          </p>
        </div>
      </div>
    </section>
  )
}
