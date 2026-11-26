import { Anchor, MapPin, Radio } from "lucide-react"

export function NavigationRange() {
  return (
    <section id="zone" className="section-wrap range-section" aria-labelledby="range-title">
      <div className="range-copy">
        <p className="eyebrow yellow-text">Limite de navigație ISSA</p>
        <h2 id="range-title">Marea devine<br />mai aproape.</h2>
        <p className="section-description">Licențele ISSA stabilesc niveluri clare de competență și distanță față de țărm. Descoperă ce ți se potrivește, cu practică la Limanu și în Grecia.</p>
        <a className="text-link" href="#cursuri">Explorează traseul de cursuri <span aria-hidden="true">→</span></a>
      </div>

      <div className="range-visual" role="img" aria-label="Diagramă ilustrativă a nivelurilor de navigație: Inshore până la 20 de mile marine și Offshore până la 120 de mile marine de țărm">
        <div className="range-grid" />
        <div className="range-coast"><span>ȚĂRM</span></div>
        <div className="range-ring ring-inshore" />
        <div className="range-ring ring-offshore" />
        <div className="range-vessel"><Anchor aria-hidden="true" /></div>
        <div className="range-marker marker-inshore"><span>INSHORE</span><strong>20 NM DE LA ȚĂRM</strong></div>
        <div className="range-marker marker-offshore"><span>OFFSHORE</span><strong>120 NM DE LA ȚĂRM</strong></div>
        <span className="range-bearing bearing-top">090°</span>
        <span className="range-bearing bearing-bottom">180°</span>
        <div className="range-caption"><Radio aria-hidden="true" /><span>ISSA · NIVELURI DE CERTIFICARE</span></div>
      </div>
    </section>
  )
}
