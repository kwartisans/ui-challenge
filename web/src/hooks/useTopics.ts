import { useCallback, useEffect, useState } from 'react';
import { fetchTopics, type TopicItem } from '../services/topicsService';

interface UseTopicsResult {
  topics: TopicItem[];
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

/**
 * Loads legal topics and exposes loading, error, and retry state.
 */
export function useTopics(): UseTopicsResult {
  const [topics, setTopics] = useState<TopicItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadTopics() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchTopics();
        if (!cancelled) {
          setTopics(response.topics);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : 'Failed to load legal topics.';
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadTopics();

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return { topics, isLoading, error, retry };
}
