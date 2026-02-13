import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { OurStory } from "@/components/our-story"
import { Programs } from "@/components/programs"
import { WhySailing } from "@/components/why-sailing"
import { Impact } from "@/components/impact"
import { Partners } from "@/components/partners"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <OurStory />
      <Programs />
      <WhySailing />
      <Impact />
      <Partners />
      <Contact />
      <Footer />
    </main>
  )
}
