import Link from "next/link"
import { NightSky } from "@/components/night-sky"

export default function NotFound() {
  return (
    <div className="wrap page">
      <NightSky hide={["library"]} />
      <h1>Can&apos;t find that one</h1>
      <p className="lede">The link might be old, or I moved the page.</p>
      <p>
        <Link href="/blog" className="text-link">
          Browse the library
        </Link>
      </p>
    </div>
  )
}
