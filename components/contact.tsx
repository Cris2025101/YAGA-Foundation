import Link from "next/link"
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react"

const faqs = [
  {
    question: "Unde au loc cursurile de navigație?",
    answer: "Pregătirea practică are loc la Limanu, pe litoralul românesc, iar anumite cursuri și extensii se desfășoară în Grecia.",
  },
  {
    question: "Pot începe dacă nu am mai navigat?",
    answer: "Da. Yacht Crew este punctul de pornire pentru începători; nivelul potrivit depinde de experiența ta practică.",
  },
  {
    question: "Ce înseamnă certificarea ISSA?",
    answer: "ISSA este o asociație internațională de școli de navigație. Cursurile sale urmează standarde comune de pregătire și certificare.",
  },
]

export function Contact() {
  return (
    <section id="contact" className="section-wrap contact-section" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div className="contact-copy">
          <p className="eyebrow">Următorul pas începe aici</p>
          <h2 id="contact-title">Ne vedem<br />pe mare?</h2>
          <p>Spune-ne ce experiență ai și te ajutăm să alegi un curs ISSA potrivit. Asociația YAGA — reprezentant ISSA în România.</p>
          <div className="contact-actions">
            <a className="button button-yellow" href="https://wa.me/40722725222" target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" /> Scrie-ne pe WhatsApp <ArrowRight aria-hidden="true" />
            </a>
            <a className="button button-outline" href="tel:+40722725222"><Phone aria-hidden="true" /> Sună-ne</a>
          </div>
        </div>
        <div className="contact-details">
          <div><MapPin aria-hidden="true" /><div><strong>Zone de practică</strong><span>Limanu, România · Grecia</span></div></div>
          <div><Phone aria-hidden="true" /><div><strong>Telefon</strong><a href="tel:+40722725222">+40 722 725 222</a></div></div>
          <div><Mail aria-hidden="true" /><div><strong>Email</strong><a href="mailto:ong@theyaga.com">ong@theyaga.com</a></div></div>
        </div>
      </div>

      <div id="issa" className="faq-block">
        <div className="faq-heading"><p className="eyebrow yellow-text">Întrebări frecvente</p><h3>Înainte să ridicăm ancora.</h3></div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
