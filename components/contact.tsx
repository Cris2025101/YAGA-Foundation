"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-accent mb-2 sm:mb-3">
            Contact
          </p>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Let's Talk
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-muted-foreground text-pretty">
            Ready to start your journey? Contact us for more information about 
            our programs or to plan a personalized experience.
          </p>
        </div>

        <div className="mt-10 sm:mt-16 grid gap-8 sm:gap-12 lg:grid-cols-2">
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground">Ask Us Anything</h3>
              <p className="mt-2 text-muted-foreground">
                Whether you are a company interested in corporate programs, a young person eager to 
                discover sailing, or you want to support our cause — we are here to help.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href="mailto:ong@theyaga.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    ong@theyaga.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <a
                    href="tel:+40722725222"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +40 722 725 222
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Sailing Location</p>
                  <p className="text-muted-foreground">Mediterranean Sea</p>
                  <p className="text-sm text-muted-foreground">March - October</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-muted p-6">
              <h4 className="font-semibold text-foreground mb-2">Your CSR Contribution</h4>
              <p className="text-sm text-muted-foreground">
                20% of your CSR contribution funds our Youth Leadership program. 
                As a partner, your company receives access to wellness and leadership programs 
                for employees — at no additional cost and fully aligned with ESRS standards.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 mb-6">
                  <CheckCircle className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Thank You!</h3>
                <p className="mt-2 text-muted-foreground">
                  Your message has been sent. We will contact you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Smith" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organization">Organization (optional)</Label>
                  <Input id="organization" placeholder="Company name" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interest">I am interested in</Label>
                  <select
                    id="interest"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="youth">Youth Leadership Program</option>
                    <option value="corporate">Corporate Retreat</option>
                    <option value="certification">ISSA Certifications</option>
                    <option value="donate">Donation / Sponsorship</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about what you are interested in..."
                    rows={4}
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
