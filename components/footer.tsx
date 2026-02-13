import Link from "next/link"
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react"

const navigation = {
  programs: [
    { name: "Youth Leadership", href: "#programs" },
    { name: "Corporate Retreats", href: "#programs" },
    { name: "ISSA Certifications", href: "#programs" },
    { name: "Social Impact", href: "#impact" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "Partners", href: "#partners" },
    { name: "Contact", href: "#contact" },
  ],
  social: [
    { name: "Facebook", href: "#", icon: Facebook },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "YouTube", href: "#", icon: Youtube },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 lg:px-8">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/">
              <span className="font-serif text-lg sm:text-xl font-bold">YAGA Foundation</span>
            </Link>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-background/70 max-w-md leading-relaxed">
              Transforming lives through the power of the sea. YAGA Foundation delivers transformative 
              educational experiences through sailing, developing leaders and building resilience for 
              young people and adults.
            </p>
            <p className="mt-4 sm:mt-6 font-serif text-xl sm:text-2xl italic text-background/80">
              Sea you there.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-background">Programs</h3>
            <ul className="mt-4 space-y-3">
              {navigation.programs.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-background">Links</h3>
            <ul className="mt-4 space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h3 className="font-semibold text-background">Social</h3>
              <div className="mt-4 flex gap-4">
                {navigation.social.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-background/70 hover:text-background transition-colors"
                    aria-label={item.name}
                  >
                    <item.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-background/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-background/60">
              © {new Date().getFullYear()} YAGA Foundation. All rights reserved.
            </p>
            <p className="text-sm text-background/60">
              Sailing • Education • Leadership • Social Impact
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
