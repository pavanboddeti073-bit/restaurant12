"use client"

import { useState } from "react"
import {
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  UtensilsCrossed,
  X,
} from "lucide-react"

import { RESTAURANT_INFO, type MenuItem } from "@/data/restaurant"

export type CartEntry = {
  item: MenuItem
  quantity: number
}

type CartDrawerProps = {
  open: boolean
  entries: CartEntry[]
  onClose: () => void
  onUpdateQty: (id: string, delta: number) => void
  onRemove: (id: string) => void
  onClear: () => void
}

export function CartDrawer({
  open,
  entries,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [orderMode, setOrderMode] = useState<"delivery" | "pickup">("delivery")
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi")
  const [customerName, setCustomerName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [notes, setNotes] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [confirmedOrder, setConfirmedOrder] = useState<{
    id: string
    total: number
    mode: "delivery" | "pickup"
    name: string
  } | null>(null)

  if (!open) return null

  const subtotal = entries.reduce((sum, e) => sum + e.item.price * e.quantity, 0)
  const packaging = entries.length > 0 && orderMode === "delivery" ? RESTAURANT_INFO.packagingFee : 0
  const gst = Math.round(subtotal * RESTAURANT_INFO.gstRate)
  const grandTotal = subtotal + packaging + gst

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    if (entries.length === 0) return
    if (!customerName.trim() || !phone.trim()) {
      setError("Please enter your name and mobile number to confirm the order.")
      return
    }
    if (orderMode === "delivery" && !address.trim()) {
      setError("Please enter your delivery address in Hyderabad.")
      return
    }

    setError(null)
    const orderId = `ZE-${Math.floor(1000 + Math.random() * 9000)}`
    setConfirmedOrder({
      id: orderId,
      total: grandTotal,
      mode: orderMode,
      name: customerName.trim(),
    })
    onClear()
  }

  const handleResetAfterOrder = () => {
    setConfirmedOrder(null)
    setCustomerName("")
    setPhone("")
    setAddress("")
    setNotes("")
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Online Order Bag"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#d4af37]/25 bg-[#0d0b08] text-[#f5efe6] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d4af37]/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-5 text-[#d4af37]" />
            <div>
              <h2 className="font-serif text-lg font-semibold tracking-wide text-[#f5efe6]">
                Your Royal Order
              </h2>
              <p className="text-[11px] text-[#b8ad99]">
                {entries.length === 0
                  ? "Select dishes from the menu"
                  : `${entries.reduce((a, b) => a + b.quantity, 0)} items · Prepared fresh to order`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="rounded-full border border-[#d4af37]/25 p-2 text-[#b8ad99] transition-colors hover:border-[#d4af37] hover:text-[#f5efe6]"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmedOrder ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex size-16 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 text-[#d4af37]">
                <CheckCircle2 className="size-8" />
              </div>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#d4af37] uppercase">
                Order Confirmed
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#f5efe6]">
                Thank you, {confirmedOrder.name}
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#b8ad99]">
                Reference <span className="font-mono text-[#d4af37]">#{confirmedOrder.id}</span> has been sent to our Jubilee Hills kitchen.
              </p>

              <div className="mt-6 w-full rounded-2xl border border-[#d4af37]/20 bg-[#15120d] p-4 text-left text-xs">
                <div className="flex justify-between py-1.5">
                  <span className="text-[#b8ad99]">Fulfillment</span>
                  <span className="font-medium text-[#f5efe6] capitalize">
                    {confirmedOrder.mode === "delivery"
                      ? "Chauffeur Brass-Pack Delivery (35–45 mins)"
                      : "Express Kitchen Pickup (20 mins)"}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#d4af37]/10 py-1.5">
                  <span className="text-[#b8ad99]">Total Paid / Due</span>
                  <span className="font-semibold text-[#d4af37]">
                    ₹{confirmedOrder.total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAfterOrder}
                className="mt-7 w-full rounded-full bg-[#d4af37] py-3 text-xs font-bold tracking-[0.16em] text-[#0a0907] uppercase transition-transform hover:scale-[1.01]"
              >
                Continue Exploring Menu
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex size-14 items-center justify-center rounded-full border border-[#d4af37]/20 bg-[#15120d] text-[#d4af37]/70">
                <UtensilsCrossed className="size-6" />
              </div>
              <p className="font-serif text-lg text-[#f5efe6]">Your table is awaiting</p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#b8ad99]">
                Explore our wood-fired starters, slow-simmered curries, and sealed-handi biryanis to begin your order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full border border-[#d4af37]/50 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#d4af37] uppercase transition-colors hover:bg-[#d4af37] hover:text-[#0a0907]"
              >
                Browse Digital Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Order mode toggle */}
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#d4af37]/20 bg-[#14110c] p-1">
                <button
                  type="button"
                  onClick={() => setOrderMode("delivery")}
                  className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all ${
                    orderMode === "delivery"
                      ? "bg-[#d4af37] text-[#0a0907] shadow"
                      : "text-[#b8ad99] hover:text-[#f5efe6]"
                  }`}
                >
                  <Truck className="size-3.5" />
                  Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setOrderMode("pickup")}
                  className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all ${
                    orderMode === "pickup"
                      ? "bg-[#d4af37] text-[#0a0907] shadow"
                      : "text-[#b8ad99] hover:text-[#f5efe6]"
                  }`}
                >
                  <UtensilsCrossed className="size-3.5" />
                  Dine-In / Pickup
                </button>
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#d4af37] uppercase">
                    Selected Dishes
                  </span>
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-[11px] text-[#b8ad99] underline-offset-4 hover:text-[#f5efe6] hover:underline"
                  >
                    Clear all
                  </button>
                </div>

                {entries.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-xl border border-[#d4af37]/15 bg-[#15120d] p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-14 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-block size-2 rounded-full ${
                            item.dietary === "veg" ? "bg-emerald-400" : "bg-rose-400"
                          }`}
                        />
                        <p className="truncate text-sm font-medium text-[#f5efe6]">
                          {item.name}
                        </p>
                      </div>
                      <p className="mt-0.5 text-xs text-[#d4af37]">
                        ₹{(item.price * quantity).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="flex size-7 items-center justify-center rounded-full border border-[#d4af37]/30 text-[#f5efe6] transition-colors hover:border-[#d4af37] hover:bg-[#d4af37]/15"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="flex size-7 items-center justify-center rounded-full border border-[#d4af37]/30 text-[#f5efe6] transition-colors hover:border-[#d4af37] hover:bg-[#d4af37]/15"
                      >
                        <Plus className="size-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="ml-1 text-[#b8ad99]/70 transition-colors hover:text-rose-400"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bill Summary */}
              <div className="space-y-2 rounded-xl border border-[#d4af37]/20 bg-[#14110c] p-4 text-xs">
                <div className="flex justify-between text-[#b8ad99]">
                  <span>Item Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                {packaging > 0 ? (
                  <div className="flex justify-between text-[#b8ad99]">
                    <span>Thermal Brass Packaging</span>
                    <span>₹{packaging.toLocaleString("en-IN")}</span>
                  </div>
                ) : null}
                <div className="flex justify-between text-[#b8ad99]">
                  <span>GST (5%)</span>
                  <span>₹{gst.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between border-t border-[#d4af37]/15 pt-2.5 text-sm font-semibold text-[#f5efe6]">
                  <span>Grand Total</span>
                  <span className="text-[#d4af37]">₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3">
                <span className="block text-[11px] font-semibold tracking-[0.18em] text-[#d4af37] uppercase">
                  Guest & Delivery Details
                </span>

                <input
                  type="text"
                  placeholder="Full Name *"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-[#d4af37]/20 bg-[#15120d] px-3.5 py-2.5 text-xs text-[#f5efe6] placeholder:text-[#b8ad99]/60 focus:border-[#d4af37] focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Mobile Number (+91) *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#d4af37]/20 bg-[#15120d] px-3.5 py-2.5 text-xs text-[#f5efe6] placeholder:text-[#b8ad99]/60 focus:border-[#d4af37] focus:outline-none"
                />
                {orderMode === "delivery" ? (
                  <textarea
                    rows={2}
                    placeholder="Delivery Address (Jubilee Hills, Banjara Hills, Madhapur...) *"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-xl border border-[#d4af37]/20 bg-[#15120d] px-3.5 py-2.5 text-xs text-[#f5efe6] placeholder:text-[#b8ad99]/60 focus:border-[#d4af37] focus:outline-none"
                  />
                ) : null}
                <input
                  type="text"
                  placeholder="Spice preference or allergy notes (optional)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-[#d4af37]/20 bg-[#15120d] px-3.5 py-2.5 text-xs text-[#f5efe6] placeholder:text-[#b8ad99]/60 focus:border-[#d4af37] focus:outline-none"
                />

                <div className="grid grid-cols-3 gap-2 pt-1">
                  {[
                    { id: "upi", label: "UPI / GPay" },
                    { id: "card", label: "Card" },
                    { id: "cod", label: "Pay at Door" },
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as "upi" | "card" | "cod")}
                      className={`flex items-center justify-center gap-1 rounded-lg border py-2 text-[11px] font-medium transition-colors ${
                        paymentMethod === pm.id
                          ? "border-[#d4af37] bg-[#d4af37]/15 text-[#d4af37]"
                          : "border-[#d4af37]/15 bg-[#15120d] text-[#b8ad99] hover:text-[#f5efe6]"
                      }`}
                    >
                      <CreditCard className="size-3" />
                      {pm.label}
                    </button>
                  ))}
                </div>

                {error ? <p className="text-xs text-rose-400">{error}</p> : null}
              </form>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        {!confirmedOrder && entries.length > 0 ? (
          <div className="border-t border-[#d4af37]/20 bg-[#0a0907] p-4">
            <button
              type="submit"
              form="checkout-form"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e5c460] py-3.5 text-xs font-bold tracking-[0.16em] text-[#0a0907] uppercase shadow-[0_10px_30px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.01]"
            >
              <Sparkles className="size-4" />
              Place Order · ₹{grandTotal.toLocaleString("en-IN")}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
