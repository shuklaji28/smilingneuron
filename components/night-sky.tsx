"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"

/** Each emoji leads to the same place on every page. */
const finds = {
  about: { emoji: "🙂", href: "/about" },
  work: { emoji: "🤑", href: "/work-with-me" },
  library: { emoji: "🤓", href: "/blog" },
}

/** Percentages of the sky that hold no links, as [left, top] ranges. */
const spots = {
  hero: [
    { left: [10, 88], top: [12, 18] },
    { left: [58, 88], top: [52, 63] },
  ],
  page: [
    { left: [30, 90], top: [11, 12] },
    { left: [78, 90], top: [12, 20] },
  ],
}

const between = ([min, max]: number[]) => `${min + Math.random() * (max - min)}%`

/** Stars behind the top of a page, with emoji hidden in the dark. The pointer is the torch that finds them. */
export function NightSky({
  hide,
  layout = "page",
}: {
  hide: (keyof typeof finds)[]
  layout?: keyof typeof spots
}) {
  const torch = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = torch.current
    if (!el) return
    const free = [...spots[layout]].sort(() => Math.random() - 0.5)
    el.querySelectorAll<HTMLElement>(".hidden-emoji").forEach((emoji, i) => {
      emoji.style.left = between(free[i].left)
      emoji.style.top = between(free[i].top)
    })

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const box = el.getBoundingClientRect()
      el.style.setProperty("--x", `${e.clientX - box.left}px`)
      el.style.setProperty("--y", `${e.clientY - box.top}px`)
    }
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [layout])

  return (
    <div className="sky" aria-hidden="true">
      <div ref={torch} className="torch">
        {hide.map((id) => (
          <Link key={id} href={finds[id].href} tabIndex={-1} className="hidden-emoji">
            {finds[id].emoji}
          </Link>
        ))}
      </div>
    </div>
  )
}
