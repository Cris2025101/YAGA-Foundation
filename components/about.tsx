"use client"

import { Compass, HeartHandshake, Users, Award } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

const icons = [Compass, HeartHandshake, Users, Award]

export function About() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section id="despre" className="section-wrap about-section" aria-labelledby="about-title">
      <div className="section-intro">
        <p className="eyebrow yellow-text">{copy.about.eyebrow}</p>
        <h2 id="about-title" className="section-title">{copy.about.title}</h2>
        <p className="section-lede">{copy.about.intro}</p>
      </div>
      <div className="values-grid">
        {copy.about.values.map((value, index) => {
          const Icon = icons[index]
          return (
            <article className="value-card" key={value.title}>
              <div className="value-card-top"><span>{String(index + 1).padStart(2, "0")}</span><Icon aria-hidden="true" /></div>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
