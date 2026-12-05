"use client"

import { useMemo, useState } from "react"
import { ArrowDown, ChefHat, Flame, ShoppingBag, Sparkles, Utensils, X } from "lucide-react"

import { BrandHeader } from "@/components/restaurant/brand-header"
import { CartDrawer, type CartEntry } from "@/components/restaurant/cart-drawer"
import { MenuSection } from "@/components/restaurant/menu-section"
import { RestaurantFooter } from "@/components/restaurant/restaurant-footer"
import DishOrbitCarousel, { type Dish } from "@/components/ui/dish-orbit-carousel"
import { MENU_ITEMS, RESTAURANT_INFO, type MenuItem } from "@/data/restaurant"

const SIGNATURE_PAIRS: { dish: Dish; menuId: string }[] = [
  {
    menuId: "br-1",
    dish: {
      title: "Hyderabadi",
      subtitle: "Dum Biryani",
      eyebrow: "#1 Royal Signature · ₹895",
      image: "/dishes/biryani.jpg",
      rating: 4.9,
      chef: "Ustad Tariq Qureshi",
      kitchen: "Sealed Clay Handi · 30 mins",
      description:
        "Deccani lamb layered with aged basmati, caramelized birista, mint, and Pampore saffron milk, slow-steamed under a dough seal.",
      likes: 648,
      ingredients: ["Aged Basmati", "Deccani Lamb", "Pampore Saffron", "Mirchi Salan"],
      accent: "#d4af37",
    },
  },
  {
    menuId: "mc-1",
    dish: {
      title: "Old Delhi",
      subtitle: "Murgh Makhani",
      eyebrow: "#2 House Classic · ₹760",
      image: "/dishes/main-course.jpg",
      rating: 4.9,
      chef: "Chef Arjun Rao",
      kitchen: "24-Hour Simmer · 25 mins",
      description:
        "Charcoal-roasted chicken tikka folded into a velvety heirloom tomato makhani gravy with cultured butter and kasuri methi.",
      likes: 534,
      ingredients: ["Tandoori Chicken", "Heirloom Tomato", "Cultured Butter", "Kasuri Methi"],
      accent: "#e29b4b",
    },
  },
  {
    menuId: "st-1",
    dish: {
      title: "Zafrani",
      subtitle: "Paneer Tikka",
      eyebrow: "#3 Ember Starter · ₹495",
      image: "/dishes/starter.jpg",
      rating: 4.8,
      chef: "Chef Meera Nair",
      kitchen: "White-Oak Tandoor · 18 mins",
      description:
        "Hand-pressed malai paneer marinated in Kashmiri saffron and hung curd, blistered over glowing white-oak embers.",
      likes: 412,
      ingredients: ["Malai Paneer", "Kashmiri Saffron", "Hung Curd", "Mint Chutney"],
      accent: "#c99e48",
    },
  },
  {
    menuId: "ds-1",
    dish: {
      title: "Gold-Leaf",
      subtitle: "Gulab Jamun",
      eyebrow: "#4 Sweet Finale · ₹365",
      image: "/dishes/dessert.jpg",
      rating: 4.9,
      chef: "Chef Elena Vance",
      kitchen: "Atelier Mithai · 10 mins",
      description:
        "Warm khoya dumplings steeped in cardamom-rose syrup over chilled saffron rabri with 24k edible gold leaf.",
      likes: 489,
      ingredients: ["Reduced Khoya", "Rose Syrup", "Saffron Rabri", "24k Gold Leaf"],
      accent: "#e5c460",
    },
  },
]

const CAROUSEL_DISHES = SIGNATURE_PAIRS.map((entry) => entry.dish)

export default function DishesPage() {
  const [cart, setCart] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [storyDish, setStoryDish] = useState<{ dish: Dish; menuItem?: MenuItem } | null>(null)

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev))
    }, 2800)
  }

  const addToCart = (item: MenuItem) => {
    setCart((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 }))
    showToast(`Added ${item.name} (₹${item.price.toLocaleString("en-IN")}) to your order`)
  }

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta
      if (nextQty <= 0) {
        const copy = { ...prev }
        delete copy[id]
        return copy
      }
      return { ...prev, [id]: nextQty }
    })
  }

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const copy = { ...prev }
      delete copy[id]
      return copy
    })
  }

  const clearCart = () => setCart({})

  const cartEntries: CartEntry[] = useMemo(() => {
    return Object.entries(cart)
      .map(([id, quantity]) => {
        const item = MENU_ITEMS.find((m) => m.id === id)
        return item ? { item, quantity } : null
      })
      .filter((entry): entry is CartEntry => entry !== null)
  }, [cart])

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.quantity, 0),
    [cartEntries]
  )
  const cartTotal = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.item.price * e.quantity, 0),
    [cartEntries]
  )

  const handleOrbitOrder = (dish: Dish, index: number) => {
    const pair = SIGNATURE_PAIRS[index]
    const menuItem = MENU_ITEMS.find((m) => m.id === pair?.menuId)
    if (menuItem) {
      addToCart(menuItem)
      setCartOpen(true)
    } else {
      showToast(`Selected ${dish.title} ${dish.subtitle}`)
    }
  }

  const handleOrbitPlay = (dish: Dish, index: number) => {
    const pair = SIGNATURE_PAIRS[index]
    const menuItem = MENU_ITEMS.find((m) => m.id === pair?.menuId)
    setStoryDish({ dish, menuItem })
  }

  return (
    <div
      id="top"
      className="min-h-screen bg-[#0a0907] text-[#f5efe6]"
      style={
        {
          "--color-background": "#0a0907",
          "--color-foreground": "#f5efe6",
          "--color-primary": "#d4af37",
          "--color-muted-foreground": "#b8ad99",
        } as React.CSSProperties
      }
    >
      <BrandHeader
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Toast Notification */}
      {toast ? (
        <div
          role="status"
          className="fixed right-4 bottom-20 z-50 flex items-center gap-2.5 rounded-full border border-[#d4af37]/60 bg-[#14110c]/95 px-4 py-2.5 text-xs font-medium text-[#f5efe6] shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md sm:bottom-6"
        >
          <Sparkles className="size-3.5 text-[#d4af37]" />
          <span>{toast}</span>
        </div>
      ) : null}

      {/* Luxury Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#d4af37]/15 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.14),_transparent_58%)] px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#15120d] px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#d4af37] uppercase">
            <Sparkles className="size-3.5" />
            {RESTAURANT_INFO.tagline}
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-[#f5efe6] sm:text-6xl lg:text-7xl">
            Where Saffron Meets <span className="text-[#d4af37]">White-Oak Fire</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#b8ad99] sm:text-base">
            Experience royal Hyderabadi dum biryanis, 24-hour charcoal-simmered lentils, and blistered sourdough naans—crafted fresh for dine-in and thermal brass delivery across Hyderabad.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e5c460] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#0a0907] uppercase shadow-[0_12px_32px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.02]"
            >
              Explore Digital Menu
              <ArrowDown className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#14110c] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#f5efe6] uppercase transition-colors hover:border-[#d4af37] hover:text-[#d4af37]"
            >
              <ShoppingBag className="size-4 text-[#d4af37]" />
              Online Order {cartCount > 0 ? `(${cartCount})` : ""}
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Signature Orbit Showcase */}
      <section id="showcase" className="border-b border-[#d4af37]/15">
        <DishOrbitCarousel
          dishes={CAROUSEL_DISHES}
          height="min(88svh, 760px)"
          loop={false}
          onOrder={handleOrbitOrder}
          onPlay={handleOrbitPlay}
        />
      </section>

      {/* Full Searchable Digital Food Menu */}
      <MenuSection
        cartQuantities={cart}
        onAdd={addToCart}
        onUpdateQty={updateQty}
      />

      {/* Culinary Heritage Section */}
      <section id="heritage" className="border-t border-[#d4af37]/15 bg-[#0e0c09] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold tracking-[0.24em] text-[#d4af37] uppercase">
              The Zafraan Standard
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#f5efe6] sm:text-4xl">
              Three Pillars of Our Kitchen
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Flame,
                title: "White-Oak & Binchotan Embers",
                copy: "Our clay tandoors burn seasoned white-oak charcoal for clean, aromatic smoke that kisses every kebab and blistered naan.",
              },
              {
                icon: ChefHat,
                title: "24-Hour Slow Dum",
                copy: "Black urad lentils simmer overnight on dying embers while biryanis steam inside hand-sealed clay handis.",
              },
              {
                icon: Utensils,
                title: "Thermal Brass Delivery",
                copy: "Every online order travels in insulated brass-lined vessels so curries and breads arrive piping hot at your table.",
              },
            ].map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#d4af37]/20 bg-[#14110c] p-7 transition-colors hover:border-[#d4af37]/50"
                >
                  <div className="mb-4 flex size-11 items-center justify-center rounded-2xl border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#d4af37]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#f5efe6]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#b8ad99]">
                    {pillar.copy}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <RestaurantFooter />

      {/* Mobile Sticky Cart Bar */}
      {cartCount > 0 ? (
        <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex w-full items-center justify-between rounded-full bg-gradient-to-r from-[#d4af37] to-[#e5c460] px-5 py-3.5 text-xs font-bold text-[#0a0907] shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
          >
            <span className="inline-flex items-center gap-2 uppercase tracking-wider">
              <ShoppingBag className="size-4" />
              {cartCount} {cartCount === 1 ? "Dish" : "Dishes"} Selected
            </span>
            <span>View Order · ₹{cartTotal.toLocaleString("en-IN")}</span>
          </button>
        </div>
      ) : null}

      {/* Chef's Story Modal (triggered by Play Video in DishOrbitCarousel) */}
      {storyDish ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Chef's Tasting Note"
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-[#120f0b] text-[#f5efe6] shadow-2xl">
            <button
              type="button"
              onClick={() => setStoryDish(null)}
              aria-label="Close tasting note"
              className="absolute top-4 right-4 z-10 rounded-full border border-[#d4af37]/30 bg-[#0a0907]/80 p-2 text-[#f5efe6] hover:border-[#d4af37]"
            >
              <X className="size-4" />
            </button>
            <div className="relative h-56 w-full">
              <img
                src={storyDish.dish.image}
                alt={`${storyDish.dish.title} ${storyDish.dish.subtitle}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120f0b] via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
                Chef&apos;s Tasting Note · {storyDish.dish.chef}
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold">
                {storyDish.dish.title} {storyDish.dish.subtitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#b8ad99]">
                {storyDish.dish.description}
              </p>
              {storyDish.menuItem ? (
                <div className="mt-6 flex items-center justify-between border-t border-[#d4af37]/15 pt-4">
                  <span className="text-lg font-bold text-[#d4af37]">
                    ₹{storyDish.menuItem.price.toLocaleString("en-IN")}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (storyDish.menuItem) {
                        addToCart(storyDish.menuItem)
                        setStoryDish(null)
                        setCartOpen(true)
                      }
                    }}
                    className="rounded-full bg-[#d4af37] px-5 py-2.5 text-xs font-bold tracking-wider text-[#0a0907] uppercase"
                  >
                    Add to Order
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <CartDrawer
        open={cartOpen}
        entries={cartEntries}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        onClear={clearCart}
      />
    </div>
  )
}
