"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function Footer() {
  const { language } = useLanguage()
  const copy = siteCopy[language]
  const year = new Date().getFullYear()

  return (
    <>
      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand">
            <Link href="#top" className="footer-logo"><Image src="/asociatiayaga/images/yaga-new-logo.png" alt="YAGA" width={110} height={52} /><span>{copy.brand.descriptor}</span></Link>
            <p className="footer-motto">{copy.footer.motto}</p>
            <p>{copy.footer.rep}</p>
          </div>
          <div className="footer-links"><h2>{copy.nav.programs}</h2><Link href="#programe">{copy.programs.cards[0].title}</Link><Link href="#programe">{copy.programs.cards[3].title}</Link><Link href="#programe">{copy.programs.cards[4].title}</Link></div>
          <div className="footer-links"><h2>YAGA</h2><Link href="#despre">{copy.nav.about}</Link><Link href="#issa">{copy.nav.issa}</Link><Link href="#contact">{copy.nav.contact}</Link><a href="https://issa.global" target="_blank" rel="noreferrer">ISSA Global<ArrowUpRight aria-hidden="true" /></a></div>
        </div>
        <div className="footer-bottom section-wrap"><span>© {year} Asociația YAGA · CIF 54523300 · {copy.footer.legal}</span><span>{copy.footer.rep}</span></div>
      </footer>
      <a className="whatsapp-float" href="https://wa.me/40722725222" target="_blank" rel="noreferrer" aria-label={`${copy.hero.whatsapp}: +40 722 725 222`}>
        <span className="whatsapp-icon"><MessageCircle aria-hidden="true" /></span><span><strong>WhatsApp</strong><small>+40 722 725 222</small></span>
      </a>
    </>
  )
}
