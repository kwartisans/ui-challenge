import { useMemo, useState } from 'react'
import type { Category } from './data/mockTopics'
import { useDebounce } from './hooks/useDebounce'
import { useTopics } from './hooks/useTopics'
import { AppHeader } from './components/AppHeader'
import { FilterChip } from './components/FilterChip'
import { SearchField } from './components/SearchField'
import { StateMessage } from './components/StateMessage'
import { TopicCard } from './components/TopicCard'
import './App.css'

// 'All' only exists in the UI, so it is added here instead of changing the Category type from the data file.
type Filter = 'All' | Category
const FILTERS: Filter[] = ['All', 'Labour', 'Land', 'Family', 'Business']

function App() {
  const { state, retry } = useTopics()
  const [filter, setFilter] = useState<Filter>('All')
  const [search, setSearch] = useState('') // updates on every keystroke (keeps the input responsive)
  const debouncedSearch = useDebounce(search, 300) // updates 300ms after the user stops typing (used for filtering)

  // Derived data: calculated from state, NOT stored in its own useState (avoids out-of-sync bugs).
  // useMemo = only recalculate when topics, the chip or the debounced text change.
  const visibleTopics = useMemo(() => {
    if (state.status !== 'success') return []
    const q = debouncedSearch.trim().toLowerCase()
    return state.topics.filter((t) => {
      const matchesFilter = filter === 'All' || t.category === filter
      const matchesSearch =
        q === '' || t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q)
      return matchesFilter && matchesSearch
    })
  }, [state, filter, debouncedSearch])

  const count = visibleTopics.length

  return (
    <>
      <AppHeader>
        <SearchField value={search} onChange={setSearch} />
      </AppHeader>

      <main className="content">
        <div className="chips" role="group" aria-label="Filter by category">
          {FILTERS.map((f) => (
            <FilterChip key={f} label={f} isActive={filter === f} onClick={() => setFilter(f)} />
          ))}
        </div>

        {/* Count only makes sense once data has loaded */}
        {state.status === 'success' && (
          <p className="count">
            {count} {count === 1 ? 'topic' : 'topics'}
          </p>
        )}

        {/* Loading state: grey pulsing placeholders with the same shape as cards */}
        {state.status === 'loading' && (
          <div className="list" aria-busy="true" aria-label="Loading topics">
            {[1, 2, 3].map((n) => (
              <div key={n} className="card card--skeleton" />
            ))}
          </div>
        )}

        {/* Error state: message + working Retry button */}
        {state.status === 'error' && (
          <StateMessage
            title="Something went wrong"
            description="We could not load the topics."
            actionLabel="Retry"
            onAction={retry}
          />
        )}

        {/* Empty state: loaded fine, but filter/search matched nothing */}
        {state.status === 'success' && count === 0 && (
          <StateMessage title="No topics found" description="Try another search or category." />
        )}

        {state.status === 'success' && count > 0 && (
          <div className="list">
            {visibleTopics.map((t) => (
              <TopicCard key={t.id} topic={t} />
            ))}
          </div>
        )}
      </main>
    </>
  )
}

export default App