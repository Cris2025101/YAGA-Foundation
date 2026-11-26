import React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap" })

export const metadata: Metadata = {
  title: "Cursuri de navigație ISSA în România | Asociația YAGA",
  description:
    "Asociația YAGA reprezintă ISSA în România. Descoperă cursuri de navigație și yachting pentru toate nivelurile, cu practică la Limanu și în Grecia.",
  keywords: [
    "cursuri de navigație România",
    "cursuri skipper ISSA",
    "școală de navigație România",
    "curs sailing Limanu",
    "curs skipper București",
    "licență ISSA România",
    "curs VHF SRC",
    "Asociația YAGA",
  ],
  category: "education",
  openGraph: {
    title: "Cursuri de navigație ISSA în România | Asociația YAGA",
    description:
      "Învață să navighezi cu cursuri ISSA pentru fiecare nivel. Practică la Limanu și în Grecia, alături de instructori certificați.",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cursuri de navigație ISSA în România | Asociația YAGA",
    description:
      "Cursuri de yachting și navigație cu certificare ISSA. Practică la Limanu și în Grecia.",
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ro">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
