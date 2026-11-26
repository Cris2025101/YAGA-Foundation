import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, BadgeCheck } from "lucide-react"

const quickFacts = [
  { value: "1969", label: "ISSA — anul înființării" },
  { value: "5 zile", label: "curs practic la Limanu" },
  { value: "4–6", label: "cursanți / grupă" },
  { value: "2 baze", label: "România și Grecia" },
]

export function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-frame">
        <div className="hero-photo" aria-hidden="true">
          <Image
            src="/images/hero-sailing.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 100vw, 54vw"
            className="object-cover"
          />
        </div>
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> Reprezentant ISSA în România</p>
          <h1 id="hero-title">Devino<br /><span>skipper.</span></h1>
          <p className="hero-intro">
            Cursuri ISSA de yachting, recunoscute internațional. Înveți să conduci o barcă cu vele, cu practică la Limanu și în Grecia.
          </p>
          <div className="hero-buttons">
            <Link className="button button-yellow" href="#gaseste-cursul">Găsește-ți cursul <ArrowRight aria-hidden="true" /></Link>
            <Link className="button button-outline" href="#cursuri">Vezi cursurile</Link>
          </div>
          <p className="hero-location"><span>01 / 04</span> Școală de navigație ISSA · România</p>
        </div>

        <aside className="hero-credential" aria-label="Despre certificarea ISSA">
          <div className="credential-photo">
            <Image
              src="/images/issa-training.jpg"
              alt="Cursanți în timpul pregătirii practice de navigație"
              fill
              sizes="(max-width: 760px) 80vw, 34vw"
              className="object-cover"
            />
            <div className="credential-stamp"><BadgeCheck aria-hidden="true" /><span>ISSA<br />TRAINING</span></div>
          </div>
          <p className="eyebrow yellow-text">Licențe internaționale</p>
          <p className="credential-title">Înveți pe mare.<br />Certifici internațional.</p>
          <p className="mono-label">ISSA · INTERNATIONAL SAILING SCHOOLS ASSOCIATION</p>
        </aside>
      </div>

      <div className="quick-facts" aria-label="Informații despre cursurile YAGA">
        {quickFacts.map((fact) => (
          <div className="quick-fact" key={fact.label}>
            <strong>{fact.value}</strong>
            <span>{fact.label}</span>
          </div>
        ))}
      </div>
      <a className="scroll-cue" href="#gaseste-cursul"><ArrowDown aria-hidden="true" /><span>Explorează</span></a>
    </section>
  )
}
