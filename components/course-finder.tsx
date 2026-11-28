"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Compass } from "lucide-react"

const experienceOptions = [
  { id: "new", label: "Sunt la început", course: "Yacht Crew", detail: "Începe cu bazele navigației și învață să faci parte dintr-un echipaj." },
  { id: "crew", label: "Am navigat ca echipaj", course: "Inshore Skipper", detail: "Următorul pas: pregătirea pentru conducerea unui yacht cu vele." },
  { id: "license", label: "Am licență Inshore", course: "Catamaran Skipper", detail: "Adaugă o extensie de licență și deprinderi specifice catamaranului." },
  { id: "refresh", label: "N-am navigat de ceva timp", course: "Monohull Refresh", detail: "Reîmprospătează manevrele înainte de următoarea ieșire pe mare." },
  { id: "offshore", label: "Vreau să navighez în larg", course: "Offshore Skipper", detail: "Explorează pregătirea avansată pentru navigație offshore." },
]

export function CourseFinder() {
  const [selected, setSelected] = useState("crew")
  const recommendation = experienceOptions.find((option) => option.id === selected) ?? experienceOptions[0]

  return (
    <section id="gaseste-cursul" className="section-wrap finder-section" aria-labelledby="finder-title">
      <div className="finder-panel">
        <div className="finder-copy">
          <p className="eyebrow">30 de secunde până la cursul potrivit</p>
          <h2 id="finder-title">Cât de departe<br />te duce licența?</h2>
          <p className="finder-intro">Alege experiența ta. Îți arătăm un punct bun de pornire pentru următorul curs de navigație ISSA.</p>
          <div className="experience-options" role="group" aria-label="Experiența ta de navigație">
            {experienceOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`experience-option${selected === option.id ? " is-selected" : ""}`}
                aria-pressed={selected === option.id}
                onClick={() => setSelected(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="recommendation-card" aria-live="polite">
          <div className="recommendation-icon"><Compass aria-hidden="true" /></div>
          <p className="eyebrow yellow-text">Punctul tău de plecare</p>
          <h3>{recommendation.course}</h3>
          <p>{recommendation.detail}</p>
          <div className="recommendation-tags"><span>ISSA</span><span>ROMÂNIA</span><span>CURS PRACTIC</span></div>
          <Link className="button button-yellow" href="#cursuri">Vezi cursurile <ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
