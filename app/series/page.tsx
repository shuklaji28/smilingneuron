import Link from "next/link"
import { NightSky } from "@/components/night-sky"
import { getActiveSeries, getSeriesPosts } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"

const description = "Some topics need more than one post. Read these in order."

export const metadata = pageMetadata("/series", "Series", description)

export default function SeriesIndex() {
  return (
    <div className="wrap page">
      <NightSky hide={["library"]} />
      <h1>Series</h1>
      <p className="lede">{description}</p>
      <ul className="rows">
        {getActiveSeries().map((item) => (
          <li key={item.id}>
            <Link href={`/series/${item.id}`} className="row">
              <span className="row-lead">{getSeriesPosts(item.id).length} parts</span>
              <span className="row-main">
                <span className="row-title">{item.name}</span>
                <span className="row-description">{item.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
