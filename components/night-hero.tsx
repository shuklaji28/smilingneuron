"use client"

import Link from "next/link"
import { useEffect, useRef, type ReactNode } from "react"
import { Smile } from "./smile"

/** Star field with a smile hidden in the dark. The pointer is the torch that finds it. */
export function NightHero({ children }: { children: ReactNode }) {
  const torch = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = torch.current
    if (!el) return
    el.style.setProperty("--smile-x", `${55 + Math.random() * 35}%`)
    el.style.setProperty("--smile-y", `${25 + Math.random() * 40}%`)

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const box = el.getBoundingClientRect()
      el.style.setProperty("--x", `${e.clientX - box.left}px`)
      el.style.setProperty("--y", `${e.clientY - box.top}px`)
    }
    // Listening on the window lets the light drift out of the hero instead of stopping at its edge.
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [])

  return (
    <section className="hero">
      <div ref={torch} className="torch" aria-hidden="true">
        <Link href="/about" tabIndex={-1} className="hidden-smile">
          <Smile size={72} />
        </Link>
      </div>
      <div className="wrap hero-text">{children}</div>
    </section>
  )
}
