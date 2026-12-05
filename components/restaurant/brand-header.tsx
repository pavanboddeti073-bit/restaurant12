"use client"

import Link from "next/link"
import { ArrowLeft, MapPin, Phone, ShoppingBag, Sparkles } from "lucide-react"

import { RESTAURANT_INFO } from "@/data/restaurant"

type BrandHeaderProps = {
  cartCount: number
  cartTotal: number
  onOpenCart: () => void
}

export function BrandLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex size-10 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#15120d] shadow-[0_0_24px_rgba(212,175,55,0.18)]">
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-[#d4af37]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <path
            d="M18 6c2.6 4.4 5.5 6.8 5.5 11.2A5.5 5.5 0 0 1 18 22.7a5.5 5.5 0 0 1-5.5-5.5C12.5 12.8 15.4 10.4 18 6Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M11 26.5h14M14 29.5h8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <span className="block font-serif text-lg font-semibold tracking-[0.14em] text-[#f5efe6] uppercase sm:text-xl">
          {RESTAURANT_INFO.name}
        </span>
        <span className="block text-[10px] tracking-[0.24em] text-[#d4af37] uppercase">
          {RESTAURANT_INFO.established}
        </span>
      </div>
    </div>
  )
}

export function BrandHeader({ cartCount, cartTotal, onOpenCart }: BrandHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#d4af37]/20 bg-[#0a0907]/90 backdrop-blur-xl">
      <div className="border-b border-[#d4af37]/10 bg-[#120f0b] px-4 py-1.5 text-[11px] text-[#b8ad99] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3 text-[#d4af37]" />
              Jubilee Hills, Hyderabad
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Phone className="size-3 text-[#d4af37]" />
              {RESTAURANT_INFO.phone}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1 text-[#d4af37] md:inline-flex">
              <Sparkles className="size-3" />
              {RESTAURANT_INFO.deliveryPromise}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-[#f5efe6]/70 transition-colors hover:text-[#d4af37]"
            >
              <ArrowLeft className="size-3" />
              Portfolio
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a href="#top" className="focus-visible:outline-none">
          <BrandLogo />
        </a>

        <nav aria-label="Restaurant navigation" className="hidden items-center gap-7 text-xs font-medium tracking-[0.16em] text-[#f5efe6]/80 uppercase md:flex">
          <a href="#showcase" className="transition-colors hover:text-[#d4af37]">
            Signature Orbit
          </a>
          <a href="#menu" className="transition-colors hover:text-[#d4af37]">
            Digital Menu
          </a>
          <a href="#heritage" className="transition-colors hover:text-[#d4af37]">
            Our Kitchen
          </a>
          <a href="#visit" className="transition-colors hover:text-[#d4af37]">
            Location
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="group relative inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/50 bg-gradient-to-r from-[#d4af37]/15 to-[#b88920]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#f5efe6] uppercase transition-all duration-300 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0907] hover:shadow-[0_0_24px_rgba(212,175,55,0.35)]"
        >
          <ShoppingBag className="size-4 text-[#d4af37] transition-colors group-hover:text-[#0a0907]" />
          <span>Order Bag</span>
          {cartCount > 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-2 py-0.5 text-[11px] font-bold text-[#0a0907] transition-colors group-hover:bg-[#0a0907] group-hover:text-[#d4af37]">
              {cartCount} · ₹{cartTotal.toLocaleString("en-IN")}
            </span>
          ) : (
            <span className="rounded-full border border-[#d4af37]/30 px-2 py-0.5 text-[10px] text-[#b8ad99] group-hover:border-[#0a0907]/30 group-hover:text-[#0a0907]">
              0
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
