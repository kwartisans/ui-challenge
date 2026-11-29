import { MOCK_TOPICS, type Topic, type TopicsResponse } from '../data/mockTopics';

/**
 * Base URL of the real topics endpoint. When it is not set, the app uses the
 * mock data, so switching to the real API only needs one line in `.env.local`:
 *
 *   VITE_TOPICS_API_URL=https://api.example.com/topics
 */
const TOPICS_API_URL: string | undefined = import.meta.env.VITE_TOPICS_API_URL;

/** Artificial delay so the loading state is visible while using mock data. */
const MOCK_DELAY_MS = 600;

/**
 * Loads the list of legal topics.
 * Components only depend on this function, never on where the data comes from.
 */
export function fetchTopics(signal?: AbortSignal): Promise<TopicsResponse> {
  return TOPICS_API_URL
    ? fetchTopicsFromApi(TOPICS_API_URL, signal)
    : fetchMockTopics(signal);
}

async function fetchTopicsFromApi(
  url: string,
  signal?: AbortSignal,
): Promise<TopicsResponse> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return parseTopicsResponse(await response.json());
}

/**
 * Checks the JSON from the server before the app trusts it, so a wrong shape
 * fails with a clear message instead of crashing somewhere in the UI.
 * Accepts `{ count, topics }` or a plain array of topics.
 */
export function parseTopicsResponse(body: unknown): TopicsResponse {
  const topics = Array.isArray(body) ? body : getTopicsField(body);

  if (!Array.isArray(topics)) {
    throw new Error('Unexpected response format from the topics API');
  }

  return { count: topics.length, topics: topics as Topic[] };
}

function getTopicsField(body: unknown): unknown {
  return typeof body === 'object' && body !== null && 'topics' in body
    ? body.topics
    : undefined;
}

/**
 * Resolves with the mock data after a short delay, like a network call.
 * Add `?simulate=error` or `?simulate=empty` to the page URL to preview the
 * error and empty states.
 */
function fetchMockTopics(signal?: AbortSignal): Promise<TopicsResponse> {
  const scenario = new URLSearchParams(window.location.search).get('simulate');

  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      if (scenario === 'error') {
        reject(new Error('Simulated network error'));
      } else if (scenario === 'empty') {
        resolve({ count: 0, topics: [] });
      } else {
        resolve(MOCK_TOPICS);
      }
    }, MOCK_DELAY_MS);

    signal?.addEventListener('abort', () => {
      window.clearTimeout(timer);
      reject(new DOMException('Request aborted', 'AbortError'));
    });
  });
}
