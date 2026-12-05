"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** A card whose lime glow follows the cursor. */
export function SpotlightCard({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px")
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px")
  }
  return (
    <div
      onPointerMove={onMove}
      className={cn(
        "spotlight bg-card rounded-2xl border transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary/50",
        className,
      )}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
