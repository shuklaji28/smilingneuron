"use client"

import Link from "next/link"
import { useEffect, useRef, type ReactNode } from "react"
import { Smile } from "./smile"

/** Star field with a smile hidden in the dark. The pointer is the torch that finds it. */
export function NightHero({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = hero.current
    if (!el) return
    el.style.setProperty("--smile-x", `${55 + Math.random() * 35}%`)
    el.style.setProperty("--smile-y", `${15 + Math.random() * 60}%`)

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const box = el.getBoundingClientRect()
      el.style.setProperty("--x", `${e.clientX - box.left}px`)
      el.style.setProperty("--y", `${e.clientY - box.top}px`)
    }
    el.addEventListener("pointermove", move)
    return () => el.removeEventListener("pointermove", move)
  }, [])

  return (
    <section ref={hero} className="hero">
      <div className="torch" aria-hidden="true">
        <Link href="/about" tabIndex={-1} className="hidden-smile">
          <Smile size={72} />
        </Link>
      </div>
      <div className="wrap hero-text">{children}</div>
    </section>
  )
}
