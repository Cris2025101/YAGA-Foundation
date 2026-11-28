"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function Partners() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section className="section-wrap partners-section" aria-labelledby="partners-title">
      <div className="section-heading"><div><p className="eyebrow yellow-text">{copy.partners.eyebrow}</p><h2 id="partners-title" className="section-title">{language === "ro" ? "O comunitate care navighează împreună." : "A community sailing together."}</h2></div></div>
      <div className="partners-grid">
        {copy.partners.items.map((partner, index) => (
          <article className="partner-card" key={partner.name}>
            <span className="partner-index">0{index + 1}</span>
            <h3>{partner.name}</h3>
            <p>{partner.role}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Founder() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section className="section-wrap founder-section" aria-labelledby="founder-title">
      <div className="founder-photo"><Image src="/asociatiayaga/images/yaga-founder.png" alt={copy.founder.imageAlt} width={560} height={640} sizes="(max-width: 760px) 90vw, 35vw" /></div>
      <div className="founder-copy">
        <p className="eyebrow yellow-text">{copy.founder.eyebrow}</p>
        <h2 id="founder-title" className="section-title">{copy.founder.name}</h2>
        <p className="founder-role">{copy.founder.role}</p>
        <p className="founder-bio">{copy.founder.bio}</p>
        <a href="mailto:ong@theyaga.com" className="text-link">{language === "ro" ? "Contactează Asociația YAGA" : "Contact Asociația YAGA"}<ArrowUpRight aria-hidden="true" /></a>
      </div>
    </section>
  )
}
