"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight, FileText, Mail, MapPin, Phone } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/yaga-copy"

export function Contact() {
  const { language } = useLanguage()
  const copy = siteCopy[language]
  const [notice, setNotice] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `${copy.contact.interest}: ${formData.get("interest")}`
    const body = [
      `${copy.contact.name}: ${formData.get("name")}`,
      `${copy.contact.email}: ${formData.get("email")}`,
      `${copy.contact.organization}: ${formData.get("organization") || "—"}`,
      `${copy.contact.interest}: ${formData.get("interest")}`,
      "",
      `${copy.contact.message}:`,
      String(formData.get("message") ?? ""),
    ].join("\n")
    window.location.href = `mailto:ong@theyaga.com?${new URLSearchParams({ subject, body }).toString()}`
    setNotice(copy.contact.sent)
  }

  return (
    <>
      <section id="faq" className="section-wrap faq-section" aria-labelledby="faq-title">
        <div className="faq-heading"><p className="eyebrow yellow-text">{copy.contact.faqEyebrow}</p><h2 id="faq-title" className="section-title">{copy.contact.faqTitle}</h2></div>
        <div className="faq-list">
          {copy.contact.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="section-wrap contact-section" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="eyebrow yellow-text">{copy.nav.contact}</p>
            <h2 id="contact-title" className="section-title">{copy.contact.titleFirst} <span>{copy.contact.titleSecond}</span></h2>
            <p className="contact-intro">{copy.contact.intro}</p>
            <div className="contact-details">
              <a href="mailto:ong@theyaga.com"><Mail aria-hidden="true" />ong@theyaga.com</a>
              <a href="tel:+40722725222"><Phone aria-hidden="true" />+40 722 725 222</a>
              <p><MapPin aria-hidden="true" />{copy.contact.registeredAddress}</p>
              <p><FileText aria-hidden="true" />{copy.contact.taxId}</p>
              <p><MapPin aria-hidden="true" />{copy.contact.location}</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>{copy.contact.name}<input autoComplete="name" name="name" required /></label>
            <label>{copy.contact.email}<input autoComplete="email" name="email" type="email" required /></label>
            <label>{copy.contact.organization}<input autoComplete="organization" name="organization" /></label>
            <label>{copy.contact.interest}<select name="interest" defaultValue={copy.contact.interests[0]}>{copy.contact.interests.map((interest) => <option key={interest}>{interest}</option>)}</select></label>
            <label className="field-full">{copy.contact.message}<textarea name="message" required rows={4} /></label>
            <button className="button button-yellow field-full" type="submit">{copy.contact.send}<ArrowRight aria-hidden="true" /></button>
            <p className="form-notice" role="status" aria-live="polite">{notice}</p>
          </form>
        </div>
      </section>
    </>
  )
}
