import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-sailing.jpg"
          alt="Sailing yacht in Mediterranean waters"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-24 sm:py-32 text-center lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-primary-foreground/80 mb-3 sm:mb-4">
            Sailing • Education • Leadership • Social Impact
          </p>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-7xl text-balance">
            Transforming Lives Through the Power of the Sea
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-primary-foreground/90 max-w-2xl mx-auto text-pretty px-2">
            YAGA Foundation delivers transformative educational experiences through sailing, 
            developing leaders and building resilience for young people and adults from vulnerable communities.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0">
            <Button size="lg" asChild className="w-full sm:w-auto bg-primary-foreground text-foreground hover:bg-primary-foreground/90">
              <Link href="#programs">
                Discover Our Programs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              <Link href="#story">
                <Play className="mr-2 h-4 w-4" />
                Our Story
              </Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator - hidden on small mobile */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
