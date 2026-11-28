"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function Hero() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-frame">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" />{copy.hero.badge}</p>
          <h1 id="hero-title">{copy.hero.titleFirst}<br /><span>{copy.hero.titleSecond}</span></h1>
          <p className="hero-intro">{copy.hero.intro}</p>
          <div className="hero-buttons">
            <Link className="button button-yellow" href="#programe">{copy.hero.programsCta}<ArrowRight aria-hidden="true" /></Link>
            <Link className="button button-outline" href="#implica-te">{copy.hero.involveCta}</Link>
          </div>
        </div>

        <figure className="hero-visual">
          <div className="hero-image-wrap">
            <Image src="/asociatiayaga/images/yaga-new-hero.jpg" alt={copy.hero.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 42vw" className="object-cover" />
          </div>
          <figcaption><span className="eyebrow">{copy.hero.imageCaption}</span><span className="hero-location">LIFE HARBOUR · {copy.hero.location.split("·").at(-1)?.trim()}</span></figcaption>
        </figure>
      </div>

      <div className="hero-stats" aria-label={language === "ro" ? "Date despre Asociația YAGA" : "About Asociația YAGA"}>
        {copy.hero.stats.map((stat) => (
          <div className="hero-stat" key={stat.value}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
      <a className="scroll-cue" href="#despre"><ArrowDown aria-hidden="true" /><span>{language === "ro" ? "Explorează" : "Explore"}</span></a>
    </section>
  )
}
