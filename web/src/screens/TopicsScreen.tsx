import { useMemo, useState } from 'react'
import { FilterChip } from '../components/FilterChip'
import { Header } from '../components/Header'
import { SearchField } from '../components/SearchField'
import { TopicCard } from '../components/TopicCard'
import { MOCK_TOPICS } from '../data/mockTopics'
import { useDebounce } from '../hooks/useDebounce'
import { filterTopics } from '../utils/FilterTopics'
import type { Filter } from '../utils/FilterTopics'
import './TopicsScreen.css'

const FILTERS: Filter[] = ['All', 'Labour', 'Land', 'Family', 'Business']
const SEARCH_DELAY_MS = 300

export function TopicsScreen() {
  const topics = MOCK_TOPICS.topics

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Filter>('All')

const debouncedQuery = useDebounce(query, SEARCH_DELAY_MS)

const visibleTopics = useMemo(
  () => filterTopics(topics, category, debouncedQuery),
  [topics, category, debouncedQuery],
)

  const count = visibleTopics.length

  return (
    <>
      <Header>
        <SearchField value={query} onChange={setQuery} />
      </Header>

      <main className="topics-screen">
        <div
          className="topics-screen__filters"
          role="group"
          aria-label="Filter by category"
        >
          {FILTERS.map((filter) => (
            <FilterChip
              key={filter}
              label={filter}
              selected={filter === category}
              onClick={() => setCategory(filter)}
            />
          ))}
        </div>

        {count === 0 ? (
          <div className="topics-screen__empty">
            <h2 className="topics-screen__empty-title">No topics found</h2>
            <p className="topics-screen__empty-text">
              Try a different search or choose another category.
            </p>
          </div>
        ) : (
          <>
            <p className="topics-screen__count">
              {count} {count === 1 ? 'topic' : 'topics'}
            </p>

            <ul className="topics-screen__list">
              {visibleTopics.map((topic) => (
                <li key={topic.id}>
                  <TopicCard topic={topic} />
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </>
  )
}