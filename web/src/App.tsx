import { useState } from "react";
import FilterChip from "./components/FilterChip";
import Header from "./components/Header";
import TopicCard from "./components/TopicCard";
import { FILTERS, type Filter } from "./filters";
import { useTopics } from "./hooks/useTopics";
import { filterTopics } from "./utils/filterTopics";

function App() {
  const { state, retry } = useTopics();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const visibleTopics =
    state.status === "success"
      ? filterTopics(state.topics, activeFilter, search)
      : [];

  function clearFilters() {
    setSearch("");
    setActiveFilter("All");
  }

  return (
    <main className="min-h-screen">
      <Header search={search} onSearchChange={setSearch} />

      <div className="no-scrollbar mx-auto flex max-w-3xl gap-2 overflow-x-auto px-6 pt-4">
        {FILTERS.map((filter) => (
          <FilterChip
            key={filter}
            label={filter}
            isActive={filter === activeFilter}
            onClick={() => setActiveFilter(filter)}
          />
        ))}
      </div>

      <section className="mx-auto max-w-3xl px-6 pt-5 pb-8">
        {state.status === "loading" && (
          <ul
            className="grid gap-3 md:grid-cols-2"
            aria-busy="true"
            aria-label="Loading topics"
          >
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="h-32 animate-pulse rounded-xl bg-line" />
            ))}
          </ul>
        )}

        {state.status === "error" && (
          <div
            role="alert"
            className="rounded-xl border border-line bg-white p-6 text-center"
          >
            <p className="font-semibold text-ink">Something went wrong</p>
            <p className="mt-1 text-[15px] text-muted">{state.message}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 h-10 rounded-full bg-navy px-5 text-sm font-medium text-white"
            >
              Retry
            </button>
          </div>
        )}

        {state.status === "success" && (
          <>
            <p className="text-[13px] text-muted">
              {visibleTopics.length}{" "}
              {visibleTopics.length === 1 ? "topic" : "topics"}
            </p>

            {visibleTopics.length === 0 ? (
              <div className="mt-3 rounded-xl border border-line bg-white p-6 text-center">
                <p className="font-semibold text-ink">No topics found</p>
                <p className="mt-1 text-[15px] text-muted">
                  Try another word or category.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 h-10 rounded-full border border-line px-5 text-sm font-medium text-ink"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {visibleTopics.map((topic) => (
                  <li key={topic.id}>
                    <TopicCard topic={topic} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default App;
