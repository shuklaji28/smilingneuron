import Link from "next/link"

export default function NotFound() {
  return (
    <div className="wrap page">
      <h1>Nothing here</h1>
      <p className="lede">This page does not exist, or it has moved.</p>
      <p>
        <Link href="/blog" className="text-link">
          Browse the library
        </Link>
      </p>
    </div>
  )
}
