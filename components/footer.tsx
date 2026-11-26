import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const courseLinks = [
  { label: "Yacht Crew", href: "#cursuri" },
  { label: "Inshore Skipper", href: "#cursuri" },
  { label: "VHF · SRC", href: "#cursuri" },
  { label: "Cursuri la Limanu", href: "#zone" },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand-lockup" aria-label="Asociația YAGA — pagina principală">
            <span className="brand-mark">yaga</span>
            <span className="brand-caption">TRAINING CENTER <span aria-hidden="true">·</span> ISSA</span>
          </Link>
          <p>Asociația YAGA reprezintă International Sailing Schools Association (ISSA) în România și te ajută să-ți găsești drumul pe mare.</p>
          <span className="footer-motto">Ne vedem pe mare.</span>
        </div>

        <div className="footer-links">
          <h2>Cursuri ISSA</h2>
          {courseLinks.map((link) => <Link key={link.label} href={link.href}>{link.label}</Link>)}
        </div>
        <div className="footer-links">
          <h2>Asociația YAGA</h2>
          <Link href="#issa">Despre ISSA</Link>
          <Link href="#zone">Zone de practică</Link>
          <Link href="#contact">Contact</Link>
          <a href="mailto:ong@theyaga.com">ong@theyaga.com <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Asociația YAGA. Toate drepturile rezervate.</span>
        <span>Reprezentant ISSA în România · Limanu · Grecia</span>
      </div>
    </footer>
  )
}
