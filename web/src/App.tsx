import { useEffect, useMemo, useState } from 'react'
import { MOCK_TOPICS, type Category, type Topic } from './data/mockTopics'
import './App.css'

type Filter = 'All' | Category

const FILTERS: Filter[] = ['All', 'Labour', 'Land', 'Family', 'Business']

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </svg>
  )
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3.5h10.5A2.5 2.5 0 0 1 18 6v14H7.5A2.5 2.5 0 0 1 5 17.5z" />
      <path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H18M9 7h5M9 10h5" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
    </svg>
  )
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: Filter
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={`filter-chip${active ? ' active' : ''}`}
      aria-pressed={active}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

function TopicCard({ topic }: { topic: Topic }) {
  const questionCount = 8 + ((topic.id * 7) % 12)
  const updatedDate = `Updated ${['12 Oct 2025', '8 Oct 2025', '5 Oct 2025', '28 Sep 2025'][topic.id % 4]}`

  return (
    <article className="topic-card">
      <div className="topic-card-heading">
        <span className={`category-tag category-${topic.category.toLowerCase()}`}>
          {topic.category}
        </span>
        {topic.isPopular && (
          <span className="popular-badge">
            <StarIcon />
            Popular
          </span>
        )}
      </div>
      <h2>{topic.title}</h2>
      <p className="topic-summary">{topic.summary}</p>
      <div className="law-reference">
        <BookIcon />
        <span>{topic.lawReference}</span>
      </div>
      <div className="topic-meta">
        <span>{questionCount} questions</span>
        <span aria-hidden="true">•</span>
        <span>{updatedDate}</span>
      </div>
    </article>
  )
}

function App() {
  const [selectedFilter, setSelectedFilter] = useState<Filter>('All')
  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [topics, setTopics] = useState<Topic[]>([])
  const [loadAttempt, setLoadAttempt] = useState(0)

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedSearch(searchInput), 250)
    return () => window.clearTimeout(timeout)
  }, [searchInput])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        setTopics(MOCK_TOPICS.topics)
        setLoading(false)
      } catch {
        setLoading(false)
        setLoadError(true)
      }
    }, 450)

    return () => window.clearTimeout(timeout)
  }, [loadAttempt])

  const filteredTopics = useMemo(() => {
    const normalizedSearch = debouncedSearch.trim().toLowerCase()

    return topics.filter((topic) => {
      const matchesFilter =
        selectedFilter === 'All' || topic.category === selectedFilter
      const matchesSearch =
        normalizedSearch.length === 0 ||
        topic.title.toLowerCase().includes(normalizedSearch) ||
        topic.summary.toLowerCase().includes(normalizedSearch)

      return matchesFilter && matchesSearch
    })
  }, [topics, selectedFilter, debouncedSearch])

  const retry = () => {
    setLoading(true)
    setLoadError(false)
    setLoadAttempt((attempt) => attempt + 1)
  }

  return (
    <main className="app-shell">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">M</div>
            <div className="brand-copy">
              <h1>Mbaza Ubutabera</h1>
              <p>Legal topics</p>
            </div>
          </div>

          <label className="search-field">
            <span className="search-icon"><SearchIcon /></span>
            <span className="sr-only">Search legal topics</span>
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search topics, e.g. dismissal"
            />
          </label>
        </div>
      </header>

      <section className="content" aria-label="Legal topics">
        <nav className="filters" aria-label="Filter topics by category">
          {FILTERS.map((filter) => (
            <FilterChip
              key={filter}
              label={filter}
              active={selectedFilter === filter}
              onClick={() => setSelectedFilter(filter)}
            />
          ))}
        </nav>

        {loading ? (
          <div className="loading-state" role="status">
            <span className="loading-spinner" />
            <span>Loading legal topics…</span>
          </div>
        ) : loadError ? (
          <div className="empty-state" role="alert">
            <h2>Couldn’t load topics</h2>
            <p>Please try again.</p>
            <button type="button" onClick={retry}>Try again</button>
          </div>
        ) : (
          <>
            <p className="topic-count" aria-live="polite">
              {filteredTopics.length} {filteredTopics.length === 1 ? 'topic' : 'topics'}
            </p>

            {filteredTopics.length > 0 ? (
              <div className="topics-grid">
                {filteredTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h2>No topics found</h2>
                <p>Try another category or search term.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFilter('All')
                    setSearchInput('')
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  )
}

export default App
