import { useCallback, useEffect, useState } from 'react';
import { fetchTopics } from '../api/topicsApi';
import type { Topic } from '../data/mockTopics';

/** One state at a time: it is impossible to be "loading" and "error" together. */
export type TopicsState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; topics: Topic[] };

/**
 * Fetches topics on mount and exposes a `retry` function.
 * Each retry bumps `attempt`, which re-runs the effect.
 */
export function useTopics() {
  const [state, setState] = useState<TopicsState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Cancels the request if the component unmounts or a retry starts,
    // so a late response can never overwrite newer state.
    const controller = new AbortController();

    fetchTopics(controller.signal)
      .then((response) => {
        setState({ status: 'success', topics: response.topics });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: 'error', message: getErrorMessage(error) });
      });

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading' });
    setAttempt((current) => current + 1);
  }, []);

  return { state, retry };
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong';
}
