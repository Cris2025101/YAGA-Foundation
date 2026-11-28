"use client"

import Link from "next/link"
import { ArrowUpRight, BadgeCheck, Globe2, GraduationCap, ShieldCheck } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

const icons = [ShieldCheck, GraduationCap, Globe2, BadgeCheck]

export function NavigationRange() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section id="issa" className="section-wrap issa-section" aria-labelledby="issa-title">
      <div className="issa-copy">
        <p className="eyebrow yellow-text">{copy.issa.eyebrow}</p>
        <h2 id="issa-title" className="section-title">{copy.issa.title}</h2>
        <p>{copy.issa.first}</p>
        <p>{copy.issa.second}</p>
        <div className="issa-links">
          <a className="text-link" href="https://yagasailing.com" target="_blank" rel="noreferrer">{copy.issa.school}<ArrowUpRight aria-hidden="true" /></a>
          <a className="text-link text-link-muted" href="https://issa.global" target="_blank" rel="noreferrer">{copy.issa.global}<ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="issa-standards" aria-label={language === "ro" ? "Responsabilitățile Asociației YAGA pentru ISSA" : "Asociația YAGA's ISSA responsibilities"}>
        {copy.issa.responsibilities.map((item, index) => {
          const Icon = icons[index]
          return (
            <article className="issa-standard" key={item.title}>
              <span className="issa-standard-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="issa-standard-icon"><Icon aria-hidden="true" /></div>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
