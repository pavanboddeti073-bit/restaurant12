import type { Metadata, Viewport } from "next"
import { JetBrains_Mono, Space_Grotesk } from "next/font/google"

import { RESTAURANT_INFO } from "@/data/restaurant"
import "./globals.css"

const body = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

const code = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: `${RESTAURANT_INFO.name} — ${RESTAURANT_INFO.tagline}`,
    template: `%s · ${RESTAURANT_INFO.name}`,
  },
  description:
    "Luxury Indian fine-dining in Jubilee Hills, Hyderabad. Explore our wood-fired starters, 24-hour curries, Hyderabadi dum biryanis, sourdough breads, and order online.",
  applicationName: RESTAURANT_INFO.name,
  keywords: [
    "Zafraan & Ember",
    "luxury Indian restaurant",
    "Hyderabad fine dining",
    "Hyderabadi dum biryani",
    "digital food menu",
    "online food ordering",
  ],
  openGraph: {
    type: "website",
    title: `${RESTAURANT_INFO.name} — ${RESTAURANT_INFO.tagline}`,
    description:
      "Royal Indian gastronomy & wood-fired kitchen. Browse our digital menu and order online.",
    siteName: RESTAURANT_INFO.name,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESTAURANT_INFO.name} — ${RESTAURANT_INFO.tagline}`,
    description:
      "Royal Indian gastronomy & wood-fired kitchen. Browse our digital menu and order online.",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#0a0907",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT_INFO.name,
  description: RESTAURANT_INFO.tagline,
  servesCuisine: "Indian Fine Dining",
  telephone: RESTAURANT_INFO.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 45, Road No. 45, Jubilee Hills",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500033",
    addressCountry: "IN",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${code.variable} dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#0a0907] text-[#f5efe6] antialiased">{children}</body>
    </html>
  )
}
