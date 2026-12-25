import Link from "next/link"
import { notFound } from "next/navigation"
import { NightSky } from "@/components/night-sky"
import { PostList } from "@/components/post-list"
import { getActiveSeries, getSeriesPosts } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export const generateStaticParams = () => getActiveSeries().map(({ id }) => ({ id }))

const find = async (params: Props["params"]) => {
  const { id } = await params
  return getActiveSeries().find((item) => item.id === id)
}

export async function generateMetadata({ params }: Props) {
  const item = await find(params)
  return item ? pageMetadata(`/series/${item.id}`, item.name, item.description) : {}
}

export default async function SeriesPage({ params }: Props) {
  const item = await find(params)
  if (!item) notFound()
  return (
    <div className="wrap page">
      <NightSky hide={["work"]} />
      <h1>{item.name}</h1>
      <p className="lede">{item.description}</p>
      {item.id === "project-24" && (
        <p>
          <Link href="/projects/24-00-00" className="text-link">
            Why this project exists
          </Link>
        </p>
      )}
      <PostList posts={getSeriesPosts(item.id)} ordered />
    </div>
  )
}
