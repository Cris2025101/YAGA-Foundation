import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Anchor, Radio, Sailboat } from "lucide-react"

const courses = [
  {
    label: "CURS PRACTIC · 2 ZILE",
    title: "Quickies",
    description: "Exersează manevrele de bază și acostarea, într-un format practic, concentrat.",
    tags: ["MONOHULL", "CATAMARAN"],
  },
  {
    label: "ISSA · SAIL · 01",
    title: "Yacht Crew",
    description: "Primii pași pe mare: înveți să lucrezi în echipaj și să te simți în largul tău la bord.",
    tags: ["ÎNCEPĂTORI", "ECHIPAJ"],
  },
  {
    label: "CURS VHF/SRC · BUCUREȘTI",
    title: "VHF · SRC",
    description: "Comunică în siguranță pe mare și învață procedurile radio maritime esențiale.",
    tags: ["RADIO MARITIM", "CERTIFICARE"],
  },
  {
    label: "EXTENSIE DE LICENȚĂ · 7 ZILE",
    title: "Catamaran Skipper",
    description: "Adaugă manevrele specifice catamaranului la experiența și licența ta Inshore.",
    tags: ["GRECIA", "CATAMARAN"],
  },
  {
    label: "EXTENSIE DE LICENȚĂ · 7 ZILE",
    title: "Monohull Refresh",
    description: "Reîmprospătează manevrele pe monohull înainte de următoarea ieșire pe mare.",
    tags: ["MONOHULL", "PRACTICĂ"],
  },
  {
    label: "ISSA · SAIL · 03",
    title: "Offshore Skipper",
    description: "Pregătire pentru navigație offshore, cu planificare de rută și experiență extinsă pe mare.",
    tags: ["OFFSHORE", "AVANSAT"],
  },
]

export function Programs() {
  return (
    <section id="cursuri" className="section-wrap courses-section" aria-labelledby="courses-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow yellow-text">Traseul ISSA</p>
          <h2 id="courses-title">De la echipaj<br className="desktop-break" /> la căpitan.</h2>
        </div>
        <p className="section-description">Fiecare nivel deschide următorul. Începe de unde ești și navighează mai departe, pas cu pas.</p>
      </div>

      <div className="course-grid">
        <article className="course-card course-card-featured">
          <div className="featured-image">
            <Image
              src="/images/youth-sailing.jpg"
              alt="Echipaj exersând navigația pe o barcă cu vele"
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
              className="object-cover"
            />
            <span className="course-badge"><Sailboat aria-hidden="true" /> CURS PRINCIPAL</span>
          </div>
          <div className="featured-content">
            <p className="course-kicker">ISSA · SAIL · 02</p>
            <h3>Inshore<br />Skipper</h3>
            <p className="course-description">Condu un yacht cu vele de până la 24 m, ziua și noaptea, până la 20 de mile de țărm, în condiții meteo moderate.</p>
            <div className="course-specs" aria-label="Detalii curs Inshore Skipper">
              <div><strong>24 m</strong><span>Lungime maximă</span></div>
              <div><strong>20 NM</strong><span>Distanță de țărm</span></div>
              <div><strong>24 h</strong><span>Zi și noapte</span></div>
              <div><strong>16+</strong><span>Vârsta minimă</span></div>
            </div>
            <Link className="button button-yellow" href="#contact">Cere detalii <ArrowRight aria-hidden="true" /></Link>
          </div>
        </article>

        {courses.map((course) => (
          <article className="course-card" key={course.title}>
            <p className="course-kicker yellow-text">{course.label}</p>
            <h3>{course.title}</h3>
            <p className="course-description">{course.description}</p>
            <div className="course-tags">
              {course.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <Link className="text-link" href="#contact">Află mai multe <ArrowRight aria-hidden="true" /></Link>
          </article>
        ))}
      </div>
      <p className="catalog-note"><Anchor aria-hidden="true" /> Toate cursurile sunt susținute de instructori certificați și urmează standardele ISSA.</p>
    </section>
  )
}
