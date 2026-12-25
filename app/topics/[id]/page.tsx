import { notFound } from "next/navigation"
import { NightSky } from "@/components/night-sky"
import { PostList } from "@/components/post-list"
import { getActiveTopics, getTopicPosts } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export const generateStaticParams = () => getActiveTopics().map(({ id }) => ({ id }))

const find = async (params: Props["params"]) => {
  const { id } = await params
  return getActiveTopics().find((topic) => topic.id === id)
}

export async function generateMetadata({ params }: Props) {
  const topic = await find(params)
  return topic ? pageMetadata(`/topics/${topic.id}`, topic.name, topic.description) : {}
}

export default async function TopicPage({ params }: Props) {
  const topic = await find(params)
  if (!topic) notFound()
  return (
    <div className="wrap page">
      <NightSky hide={["work"]} />
      <h1>{topic.name}</h1>
      <p className="lede">{topic.description}</p>
      <PostList posts={getTopicPosts(topic.id)} />
    </div>
  )
}
