"use client"

import { useMemo, useState } from "react"
import { Clock, Flame, Minus, Plus, Search, Sparkles, X } from "lucide-react"

import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DietaryType,
  type MenuCategory,
  type MenuItem,
} from "@/data/restaurant"

type MenuSectionProps = {
  cartQuantities: Record<string, number>
  onAdd: (item: MenuItem) => void
  onUpdateQty: (id: string, delta: number) => void
}

export function MenuSection({ cartQuantities, onAdd, onUpdateQty }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | MenuCategory>("All")
  const [dietary, setDietary] = useState<"all" | DietaryType>("all")
  const [query, setQuery] = useState("")

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: MENU_ITEMS.length }
    for (const cat of MENU_CATEGORIES) {
      counts[cat] = MENU_ITEMS.filter((item) => item.category === cat).length
    }
    return counts
  }, [])

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) return false
      if (dietary !== "all" && item.dietary !== dietary) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q))
      )
    })
  }, [selectedCategory, dietary, query])

  return (
    <section id="menu" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      {/* Section Heading */}
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.24em] text-[#d4af37] uppercase">
            <Sparkles className="size-3.5" />
            Curated Digital Menu
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#f5efe6] sm:text-4xl lg:text-5xl">
            Crafted Over White-Oak Embers
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#b8ad99]">
          Every dish is prepared to order using heirloom spices, Pampore saffron, and A2 ghee. Prices in ₹ INR.
        </p>
      </div>

      {/* Search & Dietary Controls */}
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#d4af37]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search biryani, paneer, truffle naan, saffron..."
            aria-label="Search food items"
            className="w-full rounded-full border border-[#d4af37]/25 bg-[#14110c] py-3 pr-10 pl-11 text-sm text-[#f5efe6] placeholder:text-[#b8ad99]/60 transition-colors focus:border-[#d4af37] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#b8ad99] hover:text-[#f5efe6]"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "All Dishes" },
            { id: "veg", label: "Pure Veg" },
            { id: "non-veg", label: "Non-Veg" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDietary(opt.id as "all" | DietaryType)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                dietary === opt.id
                  ? "border-[#d4af37] bg-[#d4af37]/15 text-[#d4af37]"
                  : "border-[#d4af37]/20 bg-[#14110c] text-[#b8ad99] hover:border-[#d4af37]/40 hover:text-[#f5efe6]"
              }`}
            >
              {opt.id !== "all" ? (
                <span
                  className={`size-2 rounded-full ${
                    opt.id === "veg" ? "bg-emerald-400" : "bg-rose-400"
                  }`}
                />
              ) : null}
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="mb-10 flex gap-2 overflow-x-auto pb-2"
      >
        {(["All", ...MENU_CATEGORIES] as const).map((category) => {
          const active = selectedCategory === category
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
                active
                  ? "border-[#d4af37] bg-[#d4af37] text-[#0a0907] shadow-[0_8px_24px_rgba(212,175,55,0.28)]"
                  : "border-[#d4af37]/20 bg-[#14110c] text-[#b8ad99] hover:border-[#d4af37]/50 hover:text-[#f5efe6]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? "bg-[#0a0907]/15 text-[#0a0907]" : "bg-[#f5efe6]/5 text-[#b8ad99]"
                }`}
              >
                {categoryCounts[category]}
              </span>
            </button>
          )
        })}
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-[#d4af37]/20 bg-[#14110c] px-6 py-16 text-center">
          <p className="font-serif text-xl text-[#f5efe6]">No dishes match your filter</p>
          <p className="mt-2 text-sm text-[#b8ad99]">
            Try clearing your search or switching to All Dishes.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All")
              setDietary("all")
              setQuery("")
            }}
            className="mt-5 rounded-full border border-[#d4af37] px-5 py-2 text-xs font-semibold tracking-wider text-[#d4af37] uppercase transition-colors hover:bg-[#d4af37] hover:text-[#0a0907]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const qty = cartQuantities[item.id] ?? 0
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#120f0b] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/60 hover:shadow-[0_20px_50px_-24px_rgba(212,175,55,0.35)]"
              >
                {/* Dish Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1a1510]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120f0b] via-transparent to-black/25" />

                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5efe6]/20 bg-[#0a0907]/80 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#f5efe6] uppercase backdrop-blur-md">
                      <span
                        className={`size-2 rounded-full ${
                          item.dietary === "veg" ? "bg-emerald-400" : "bg-rose-400"
                        }`}
                      />
                      {item.dietary === "veg" ? "Veg" : "Non-Veg"}
                    </span>
                    {item.isSignature ? (
                      <span className="rounded-full bg-[#d4af37] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#0a0907] uppercase">
                        Chef&apos;s Signature
                      </span>
                    ) : null}
                  </div>

                  <div className="absolute right-3.5 bottom-3 rounded-full border border-[#d4af37]/40 bg-[#0a0907]/85 px-3.5 py-1 text-sm font-bold text-[#d4af37] backdrop-blur-md">
                    ₹{item.price.toLocaleString("en-IN")}
                  </div>
                </div>

                {/* Dish Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#b8ad99]">
                    <span className="tracking-[0.14em] text-[#d4af37]/90 uppercase">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Flame className="size-3 text-[#d4af37]" />
                        {item.spice}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3 text-[#d4af37]" />
                        {item.prepTime}
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#f5efe6]">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-[#d4af37]/80">{item.subtitle}</p>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#b8ad99]">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full border border-[#d4af37]/15 bg-[#1b1711] px-2.5 py-0.5 text-[10px] text-[#f5efe6]/75"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-[#d4af37]/15 pt-4">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAdd(item)}
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#d4af37] uppercase transition-all duration-300 hover:bg-[#d4af37] hover:text-[#0a0907]"
                      >
                        <Plus className="size-3.5" />
                        Add to Order
                      </button>
                    ) : (
                      <div className="flex items-center justify-between rounded-full border border-[#d4af37] bg-[#d4af37]/15 px-3 py-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex size-7 items-center justify-center rounded-full bg-[#0a0907]/60 text-[#f5efe6] transition-colors hover:bg-[#d4af37] hover:text-[#0a0907]"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="text-xs font-bold text-[#f5efe6]">
                          {qty} in bag · ₹{(item.price * qty).toLocaleString("en-IN")}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Add one more ${item.name}`}
                          className="flex size-7 items-center justify-center rounded-full bg-[#d4af37] text-[#0a0907] transition-transform hover:scale-105"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
