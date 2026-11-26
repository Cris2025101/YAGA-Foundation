"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Menu, X } from "lucide-react"

const navigation = [
  { name: "Găsește-ți cursul", href: "#gaseste-cursul" },
  { name: "Cursuri", href: "#cursuri" },
  { name: "Zone de practică", href: "#zone" },
  { name: "Despre ISSA", href: "#issa" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav aria-label="Navigare principală" className="site-nav">
        <Link href="/" className="brand-lockup" aria-label="Asociația YAGA — pagina principală">
          <span className="brand-mark">yaga</span>
          <span className="brand-caption">TRAINING CENTER <span aria-hidden="true">·</span> ISSA</span>
        </Link>

        <div className="desktop-nav">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.name}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <a className="language-toggle" href="#contact" aria-label="Limba română selectată">
            <span>RO</span><span aria-hidden="true">EN</span>
          </a>
          <Link className="button button-yellow nav-book" href="#contact">
            Rezervă <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Închide meniul" : "Deschide meniul"}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="mobile-nav-panel">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
              {item.name}
            </Link>
          ))}
          <Link className="button button-yellow" href="#contact" onClick={() => setMobileMenuOpen(false)}>
            Rezervă un curs <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  )
}
