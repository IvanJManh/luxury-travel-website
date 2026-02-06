import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

const quickLinks = [
  { href: "/packages", label: "Tour Packages" },
  { href: "/destinations", label: "Destinations" },
  { href: "/tailor-made", label: "Tailor-Made Tours" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
]

const destinations = [
  { href: "/destinations/sigiriya", label: "Sigiriya" },
  { href: "/destinations/kandy", label: "Kandy" },
  { href: "/destinations/ella", label: "Ella" },
  { href: "/destinations/galle", label: "Galle" },
  { href: "/destinations/yala", label: "Yala" },
  { href: "/destinations/mirissa", label: "Mirissa" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-16 lg:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-tight text-background">
                Ceylon Gate
              </span>
            </Link>
            <p className="mt-4 text-background/70 text-sm leading-relaxed max-w-xs">
              Crafting extraordinary journeys through Sri Lanka since 2015. Your
              gateway to luxury travel experiences in the Pearl of the Indian
              Ocean.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6 text-background">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6 text-background">
              Destinations
            </h3>
            <ul className="space-y-3">
              {destinations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6 text-background">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@ceylongatetravels.com"
                  className="flex items-start gap-3 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>info@ceylongatetravels.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+94112345678"
                  className="flex items-start gap-3 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>+94 11 234 5678</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-background/70">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>
                    42 Galle Road, Colombo 03
                    <br />
                    Sri Lanka
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-background/50">
              &copy; {new Date().getFullYear()} Ceylon Gate Travels. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-xs text-background/50 hover:text-background/70 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-background/50 hover:text-background/70 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
