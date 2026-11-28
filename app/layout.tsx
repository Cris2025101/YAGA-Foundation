import React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://asociatiayaga.theyaga.com"),
  alternates: { canonical: "/" },
  title: "Asociația YAGA | Reprezentantul ISSA în România",
  description:
    "Asociația YAGA folosește navigația cu vele pentru educație, leadership și impact social. Suntem reprezentantul ISSA în România, cu programe în România și Grecia.",
  keywords: [
    "Asociația YAGA",
    "ISSA România",
    "International Sailing Schools Association România",
    "Youth Leadership navigație",
    "educație nautică România",
    "programe sociale navigație",
    "YAGA Sailing School",
    "Life Harbour",
  ],
  category: "non-profit organization",
  openGraph: {
    title: "Asociația YAGA | Reprezentantul ISSA în România",
    description:
      "Navigația ca școală de viață: programe de leadership, educație nautică și impact social pentru tineri, profesori și echipe.",
    locale: "ro_RO",
    type: "website",
    url: "https://asociatiayaga.theyaga.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Asociația YAGA | Reprezentantul ISSA în România",
    description:
      "Folosim navigația cu vele pentru educație, leadership și impact social în România.",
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
