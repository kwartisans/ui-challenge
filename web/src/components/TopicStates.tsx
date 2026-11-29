interface EmptyStateProps {
  hasFilters: boolean;
  onResetFilters: () => void;
}

export function EmptyState({ hasFilters, onResetFilters }: EmptyStateProps) {
  return (
    <div className="state-card" role="status">
      <h2 className="state-card__title">No matching topics</h2>
      <p className="state-card__description">
        {hasFilters
          ? 'Try adjusting your search query or selecting a different category.'
          : 'There are no legal topics available right now.'}
      </p>
      {hasFilters && (
        <button
          type="button"
          className="state-card__button"
          onClick={onResetFilters}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="state-card state-card--error" role="alert">
      <h2 className="state-card__title">Could not load topics</h2>
      <p className="state-card__description">{message}</p>
      <button
        type="button"
        className="state-card__button"
        onClick={onRetry}
      >
        Try again
      </button>
    </div>
  );
}

export function LoadingSkeleton() {
  return (
    <div className="topics-grid" aria-busy="true" aria-label="Loading topics">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="topic-card topic-card--skeleton">
          <div className="skeleton-line skeleton-line--short" />
          <div className="skeleton-line skeleton-line--title" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line--medium" />
        </div>
      ))}
    </div>
  );
}
