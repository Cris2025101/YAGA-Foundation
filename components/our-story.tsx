"use client"

import { Anchor, Compass } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function OurStory() {
  const { language } = useLanguage()
  const copy = siteCopy[language]

  return (
    <section className="section-wrap story-section" aria-labelledby="story-title">
      <div className="story-mark" aria-hidden="true"><Anchor /><span>YAGA<br />2019</span></div>
      <div className="story-content">
        <p className="eyebrow yellow-text">{copy.story.eyebrow}</p>
        <h2 id="story-title" className="section-title">{copy.story.title}</h2>
        <p>{copy.story.first}</p>
        <p>{copy.story.second}</p>
        <blockquote><Compass aria-hidden="true" /><span>{copy.story.quote}</span></blockquote>
      </div>
    </section>
  )
}
