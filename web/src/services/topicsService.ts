import { MOCK_TOPICS, type Topic, type TopicsResponse } from '../data/mockTopics';

export interface TopicItem extends Topic {
  questionsCount?: number;
  updatedAt?: string;
}

/**
 * Fetches legal topics.
 * Currently resolves with local MOCK_TOPICS; swap the body with a `fetch()`
 * call when connecting to the live REST API.
 */
export async function fetchTopics(): Promise<TopicsResponse> {
  return Promise.resolve(MOCK_TOPICS);
}
