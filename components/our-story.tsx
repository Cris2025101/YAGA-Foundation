import { Users } from "lucide-react"

const skills = [
  "Leadership under pressure",
  "Team communication",
  "Problem-solving in real-time",
  "Emotional resilience",
  "Self-confidence",
  "Adaptability",
]

const timeline = [
  { year: "2010", title: "Inception", description: "The idea for YAGA was born.", icon: Users },
  { year: "2015", title: "First Gathering", description: "Organized the first exclusive yacht gathering.", icon: Users },
  { year: "2020", title: "Foundation Launch", description: "Launched YAGA Foundation to give back to the community.", icon: Users },
  { year: "2023", title: "Global Reach", description: "Expanded programs to multiple countries.", icon: Users },
]

export function OurStory() {
  return (
    <section id="story" className="py-16 sm:py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-accent mb-2 sm:mb-3">
            Our Story
          </p>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            From Passionate Sailors to Purpose-Driven Foundation
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-muted-foreground text-pretty">
            What began as an exclusive gathering of sea enthusiasts has evolved into something truly 
            transformative. YAGA started with a simple belief: that the most meaningful experiences 
            happen where the horizon stretches endlessly and life takes on a different rhythm.
          </p>
        </div>

        {/* Origin Story */}
        <div className="mt-10 sm:mt-16 grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="font-serif text-xl font-bold text-foreground sm:text-3xl">
              Why We Started the Foundation
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              After years of organizing yacht gatherings, retreats, and sailing experiences for passionate 
              adventurers, we realized something profound: the transformation we witnessed in people at 
              sea was too powerful to keep exclusive.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We saw executives find clarity, burned-out professionals rediscover purpose, and strangers 
              become lifelong friends — all through the simple act of sailing together. We asked ourselves: 
              what if we could bring this same transformative power to those who need it most?
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              That question became YAGA Foundation — our commitment to giving back to the community by 
              creating meaningful experiences for people who need a psychological reset, guidance, and 
              the life skills that only the sea can teach.
            </p>
          </div>
          <div className="order-1 lg:order-2 rounded-2xl bg-card border border-border p-5 sm:p-8">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Every Wave Lifts Another</p>
                <p className="text-sm text-muted-foreground">Our guiding principle</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We do not organize escapes — we craft turning points. When you sail with YAGA, you are 
              powering healing and leadership journeys for vulnerable youth and adults. Your experience 
              directly funds life-changing programs for people who have hit rock bottom.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {skills.map((skill) => (
                <div key={skill} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span className="text-sm text-foreground">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vision */}
        <div className="mt-12 sm:mt-24 rounded-2xl bg-primary p-5 sm:p-8 lg:p-12 text-center">
          <h3 className="font-serif text-xl font-bold text-primary-foreground sm:text-3xl">
            Where We Are Headed
          </h3>
          <p className="mt-4 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            The future of sailing is not just about adventure — it is about meaningful connection, 
            discovery, and giving back. It is about transforming experience into purpose. And it is 
            about recognizing that the most powerful journeys happen when we sail together.
          </p>
          
          <p className="mt-4 font-semibold text-primary-foreground">
            That is the YAGA way.
          </p>
        </div>
      </div>
    </section>
  )
}
