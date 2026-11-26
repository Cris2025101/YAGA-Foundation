import { Contact } from "@/components/contact"
import { CourseFinder } from "@/components/course-finder"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { NavigationRange } from "@/components/navigation-range"
import { Programs } from "@/components/programs"

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Asociația YAGA — ISSA România",
  description:
    "Asociația YAGA reprezintă International Sailing Schools Association (ISSA) în România și organizează cursuri de navigație și yachting cu certificare ISSA.",
  areaServed: {
    "@type": "Country",
    name: "România",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "RO",
  },
  telephone: "+40 722 725 222",
  email: "ong@theyaga.com",
  knowsAbout: [
    "Cursuri de navigație ISSA",
    "Inshore Skipper",
    "Yacht Crew",
    "VHF-SRC",
    "Școală de yachting în România",
  ],
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Header />
      <Hero />
      <CourseFinder />
      <Programs />
      <NavigationRange />
      <Contact />
      <Footer />
    </main>
  )
}
