"use client"

import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function WhySailing() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section className="section-wrap why-section" aria-labelledby="why-title">
      <div className="why-photo">
        <Image src="/asociatiayaga/images/yaga-equal-at-sea.webp" alt={copy.why.imageAlt} fill sizes="(max-width: 760px) 100vw, 45vw" className="object-cover why-sailing-image" />
        <span className="image-caption">{language === "ro" ? "FLOTILA YAGA · PE MARE" : "YAGA FLOTILLA · AT SEA"} · © RAZVAN FOTOGRAV</span>
      </div>
      <div className="why-copy">
        <p className="eyebrow yellow-text">{copy.why.eyebrow}</p>
        <h2 id="why-title" className="section-title">{copy.why.title}</h2>
        <div className="reason-list">
          {copy.why.reasons.map((reason, index) => (
            <article className="reason-item" key={reason.title}>
              <span className="reason-number">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{reason.title}</h3><p>{reason.text}</p></div>
            </article>
          ))}
        </div>
        <p className="why-note">{copy.why.note}</p>
      </div>
    </section>
  )
}
