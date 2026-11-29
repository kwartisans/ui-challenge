import { useMemo, useState } from 'react';
import { AppHeader } from '../components/AppHeader/AppHeader';
import { CategoryFilters } from '../components/CategoryFilters/CategoryFilters';
import { SearchField } from '../components/SearchField/SearchField';
import { StatusMessage } from '../components/StatusMessage/StatusMessage';
import { TopicList } from '../components/TopicList/TopicList';
import { TopicListSkeleton } from '../components/TopicList/TopicListSkeleton';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useTopics } from '../hooks/useTopics';
import { filterTopics, type CategoryFilter } from '../utils/filterTopics';
import { pluralize } from '../utils/format';
import styles from './TopicsPage.module.css';

const SEARCH_DEBOUNCE_MS = 300;

export function TopicsPage() {
  const { state, retry } = useTopics();
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [searchText, setSearchText] = useState('');
  const debouncedSearch = useDebouncedValue(searchText, SEARCH_DEBOUNCE_MS);
  // Typing waits for the debounce, but clearing the search applies instantly.
  const activeSearch = searchText === '' ? '' : debouncedSearch;

  const allTopics = state.status === 'success' ? state.topics : null;

  // Recomputed only when the data, the category or the active search change.
  const visibleTopics = useMemo(
    () => (allTopics ? filterTopics(allTopics, category, activeSearch) : []),
    [allTopics, category, activeSearch],
  );

  const clearFilters = () => {
    setCategory('All');
    setSearchText('');
  };

  function renderResults() {
    if (state.status === 'loading') {
      return (
        <>
          <p className={styles.count}>Loading topics…</p>
          <TopicListSkeleton />
        </>
      );
    }

    if (state.status === 'error') {
      return (
        <StatusMessage
          role="alert"
          title="Couldn't load topics"
          description="Check your internet connection and try again."
          details={state.message}
          actionLabel="Try again"
          onAction={retry}
        />
      );
    }

    if (state.topics.length === 0) {
      return (
        <StatusMessage
          title="No topics yet"
          description="New legal topics will appear here once they are published."
          actionLabel="Refresh"
          onAction={retry}
        />
      );
    }

    return (
      <>
        <p className={styles.count} role="status">
          {pluralize(visibleTopics.length, 'topic')}
        </p>
        {visibleTopics.length > 0 ? (
          <TopicList topics={visibleTopics} />
        ) : (
          <StatusMessage
            title="No topics found"
            description="Try another word or category."
            actionLabel="Clear filters"
            onAction={clearFilters}
          />
        )}
      </>
    );
  }

  return (
    <>
      <AppHeader title="Mbaza Ubutabera" subtitle="Legal topics">
        <SearchField
          label="Search topics"
          placeholder="Search topics, e.g. dismissal"
          value={searchText}
          onChange={setSearchText}
        />
      </AppHeader>

      <main className={styles.main}>
        <CategoryFilters selected={category} onChange={setCategory} />
        <section
          className={styles.results}
          aria-label="Topics"
          aria-busy={state.status === 'loading'}
        >
          {renderResults()}
        </section>
      </main>
    </>
  );
}
