import { useMemo, useState } from 'react';
import './App.css';
import { FilterChip } from './components/FilterChip';
import { SearchField } from './components/SearchField';
import { TopicCard } from './components/TopicCard';
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from './components/TopicStates';
import type { Category } from './data/mockTopics';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import { useTopics } from './hooks/useTopics';

type FilterOption = 'All' | Category;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Labour',
  'Land',
  'Family',
  'Business',
];

export function App() {
  const { topics, isLoading, error, retry } = useTopics();
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedQuery = useDebouncedValue(searchQuery, 200);

  const filteredTopics = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLowerCase();

    return topics.filter((topic) => {
      const matchesCategory =
        selectedCategory === 'All' || topic.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.summary.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [topics, selectedCategory, debouncedQuery]);

  const hasActiveFilters =
    selectedCategory !== 'All' || searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const countLabel = `${filteredTopics.length} ${
    filteredTopics.length === 1 ? 'topic' : 'topics'
  }`;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="brand">
            <div className="brand__logo" aria-hidden="true">
              M
            </div>
            <div className="brand__text">
              <h1 className="brand__title">Mbaza Ubutabera</h1>
              <p className="brand__subtitle">Legal topics</p>
            </div>
          </div>

          <SearchField value={searchQuery} onChange={setSearchQuery} />
        </div>
      </header>

      <nav className="filters-bar" aria-label="Filter topics by category">
        <div className="filters-bar__inner">
          {FILTER_OPTIONS.map((category) => (
            <FilterChip
              key={category}
              label={category}
              isActive={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            />
          ))}
        </div>
      </nav>

      <main className="topics-content">
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={retry} />
        ) : (
          <>
            <p className="topics-count" aria-live="polite">
              {countLabel}
            </p>

            {filteredTopics.length === 0 ? (
              <EmptyState
                hasFilters={hasActiveFilters}
                onResetFilters={handleResetFilters}
              />
            ) : (
              <div className="topics-grid">
                {filteredTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
