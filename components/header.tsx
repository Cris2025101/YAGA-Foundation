"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, setLanguage } = useLanguage()
  const copy = siteCopy[language]
  const links = [
    { label: copy.nav.about, href: "#despre" },
    { label: copy.nav.issa, href: "#issa" },
    { label: copy.nav.programs, href: "#programe" },
    { label: copy.nav.faq, href: "#faq" },
    { label: copy.nav.contact, href: "#contact" },
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav aria-label={language === "ro" ? "Navigare principală" : "Main navigation"} className="site-nav">
        <Link href="#top" className="brand-lockup" aria-label={copy.brand.home} onClick={closeMenu}>
          <Image src="/asociatiayaga/images/yaga-new-logo.png" alt="YAGA" width={92} height={38} priority />
          <span>{copy.brand.descriptor}</span>
        </Link>

        <div className="desktop-nav">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </div>

        <div className="nav-actions">
          <div className="language-switch" role="group" aria-label={language === "ro" ? "Selectează limba" : "Choose language"}>
            <button type="button" onClick={() => setLanguage("ro")} aria-pressed={language === "ro"}>RO</button>
            <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
          </div>
          <Link className="button button-yellow nav-cta" href="#implica-te">{copy.nav.cta}</Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? (language === "ro" ? "Închide meniul" : "Close menu") : (language === "ro" ? "Deschide meniul" : "Open menu")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="mobile-nav-panel">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={closeMenu}>{link.label}</Link>)}
          <Link className="button button-yellow" href="#implica-te" onClick={closeMenu}>{copy.nav.cta}<ArrowUpRight aria-hidden="true" /></Link>
          <div className="language-switch mobile-language-switch" role="group" aria-label={language === "ro" ? "Selectează limba" : "Choose language"}>
            <button type="button" onClick={() => setLanguage("ro")} aria-pressed={language === "ro"}>RO</button>
            <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
          </div>
        </div>
      )}
    </header>
  )
}
