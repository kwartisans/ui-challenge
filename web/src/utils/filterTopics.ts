import type { Topic } from '../data/mockTopics'
import type { Filter } from '../filters'

export function filterTopics(topics: Topic[], filter: Filter, search: string): Topic[] {
  const query = search.trim().toLowerCase()

  return topics.filter((topic) => {
    const matchesFilter = filter === 'All' || topic.category === filter
    const matchesSearch =
      topic.title.toLowerCase().includes(query) || topic.summary.toLowerCase().includes(query)

    return matchesFilter && matchesSearch
  })
}