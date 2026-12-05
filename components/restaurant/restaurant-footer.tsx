"use client"

import { Clock, Mail, MapPin, Phone, Sparkles } from "lucide-react"

import { BrandLogo } from "@/components/restaurant/brand-header"
import { RESTAURANT_INFO } from "@/data/restaurant"

export function RestaurantFooter() {
  return (
    <footer id="visit" className="border-t border-[#d4af37]/20 bg-[#070605] text-[#f5efe6]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#b8ad99]">
              {RESTAURANT_INFO.tagline}. Slow-simmered gravies, sealed-handi biryanis, and wood-fired kebabs crafted in the heart of Jubilee Hills.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
              Location & Hours
            </span>
            <p className="flex items-start gap-2.5 text-[#b8ad99]">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#d4af37]" />
              <span>{RESTAURANT_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#b8ad99]">
              <Clock className="size-4 shrink-0 text-[#d4af37]" />
              <span>{RESTAURANT_INFO.hours}</span>
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
              Concierge & Reservations
            </span>
            <p className="flex items-center gap-2.5 text-[#b8ad99]">
              <Phone className="size-4 shrink-0 text-[#d4af37]" />
              <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-[#d4af37]">
                {RESTAURANT_INFO.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-[#b8ad99]">
              <Mail className="size-4 shrink-0 text-[#d4af37]" />
              <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-[#d4af37]">
                {RESTAURANT_INFO.email}
              </a>
            </p>
            <p className="inline-flex items-center gap-2 pt-1 text-[#d4af37]">
              <Sparkles className="size-3.5" />
              Valet Parking & Private Dining Available
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#d4af37]/15 pt-6 text-[11px] text-[#b8ad99]/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.</p>
          <p>Prices exclude 5% GST · Thermal Brass Packaging for Delivery</p>
        </div>
      </div>
    </footer>
  )
}
