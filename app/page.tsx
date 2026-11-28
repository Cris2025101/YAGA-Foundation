import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Founder, Partners } from "@/components/partners"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Impact } from "@/components/impact"
import { LanguageProvider } from "@/components/language-provider"
import { NavigationRange } from "@/components/navigation-range"
import { OurStory } from "@/components/our-story"
import { Programs } from "@/components/programs"
import { WhySailing } from "@/components/why-sailing"

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Asociația YAGA",
  description:
    "Asociația YAGA este o organizație non-profit care folosește navigația cu vele pentru educație, leadership și impact social și reprezintă ISSA în România.",
  url: "https://www.theyaga.com/asociatiayaga",
  taxID: "54523300",
  areaServed: { "@type": "Country", name: "România" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bd. Dacia nr. 93",
    addressLocality: "București",
    addressRegion: "Sector 2",
    addressCountry: "RO",
  },
  telephone: "+40 722 725 222",
  email: "ong@theyaga.com",
  sameAs: ["https://issa.global", "https://yagasailing.com"],
  knowsAbout: ["International Sailing Schools Association", "Educație nautică", "Youth Leadership", "Leadership prin navigație", "Impact social în România"],
}

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen overflow-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <Header />
        <Hero />
        <About />
        <NavigationRange />
        <Programs />
        <WhySailing />
        <OurStory />
        <Impact />
        <Partners />
        <Founder />
        <Contact />
        <Footer />
      </main>
    </LanguageProvider>
  )
}
