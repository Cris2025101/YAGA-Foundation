"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function Programs() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section id="programe" className="section-wrap programs-section" aria-labelledby="programs-title">
      <div className="section-heading">
        <div><p className="eyebrow yellow-text">{copy.programs.eyebrow}</p><h2 id="programs-title" className="section-title">{copy.programs.title}</h2></div>
        <p className="section-lede">{copy.programs.intro}</p>
      </div>
      <div className="program-grid">
        {copy.programs.cards.map((program, index) => (
          <article className={`program-card${index === 0 ? " program-card-featured" : ""}`} key={program.title}>
            <div className="program-meta"><span>{program.category}</span><span>{program.detail}</span></div>
            <div className="program-body"><h3>{program.title}</h3><p>{program.text}</p></div>
            <div className="program-tags">{program.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <Link href={index === 3 ? "https://yagasailing.com" : "#contact"} className="text-link" target={index === 3 ? "_blank" : undefined} rel={index === 3 ? "noreferrer" : undefined}>{copy.programs.link}<ArrowUpRight aria-hidden="true" /></Link>
          </article>
        ))}
      </div>
    </section>
  )
}
