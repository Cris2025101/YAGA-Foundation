"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function Impact() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section id="implica-te" className="section-wrap involve-section" aria-labelledby="involve-title">
      <div className="section-heading">
        <div><p className="eyebrow yellow-text">{copy.involve.eyebrow}</p><h2 id="involve-title" className="section-title">{copy.involve.title}</h2></div>
      </div>
      <div className="involve-grid">
        {copy.involve.cards.map((card, index) => (
          <article className={`involve-card${index === 0 ? " involve-card-featured" : ""}`} key={card.title}>
            <p className="eyebrow">{card.category}</p>
            <h3>{card.title}</h3>
            <p className="involve-description">{card.text}</p>
            <Link href="mailto:ong@theyaga.com" className="button button-outline">{card.cta}<ArrowUpRight aria-hidden="true" /></Link>
          </article>
        ))}
      </div>
    </section>
  )
}
