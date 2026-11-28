import type { Category, Topic } from '../data/mockTopics'

export type Filter = 'All' | Category

export function filterTopics(
  topics: Topic[],
  category: Filter,
  query: string,
): Topic[] {
  const search = query.trim().toLowerCase()

  return topics.filter((topic) => {
    const matchesCategory = category === 'All' || topic.category === category
    const matchesSearch =
      search === '' ||
      topic.title.toLowerCase().includes(search) ||
      topic.summary.toLowerCase().includes(search)

    return matchesCategory && matchesSearch
  })
}