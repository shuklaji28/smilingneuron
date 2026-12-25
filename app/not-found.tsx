import Link from "next/link"

export default function NotFound() {
  return (
    <div className="wrap page">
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
