import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

const inter = Inter({ subsets: ["latin"] })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })

export const metadata: Metadata = {
  title: {
    default: "Ceylon Gate Travels | Luxury Tailor-Made Tours in Sri Lanka",
    template: "%s | Ceylon Gate Travels",
  },
  description:
    "Experience Sri Lanka in unparalleled luxury. Bespoke tours, private chauffeurs, handpicked accommodations, and 24/7 support for the discerning traveler.",
  keywords: [
    "Sri Lanka luxury tours",
    "Ceylon travel",
    "tailor-made holidays",
    "private tours Sri Lanka",
    "boutique travel",
  ],
  authors: [{ name: "Ceylon Gate Travels" }],
  creator: "Ceylon Gate Travels",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ceylongatetravels.com",
    siteName: "Ceylon Gate Travels",
    title: "Ceylon Gate Travels | Luxury Tailor-Made Tours in Sri Lanka",
    description:
      "Experience Sri Lanka in unparalleled luxury. Bespoke tours, private chauffeurs, and handpicked accommodations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ceylon Gate Travels | Luxury Tours in Sri Lanka",
    description: "Experience Sri Lanka in unparalleled luxury.",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#1a1a1a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
