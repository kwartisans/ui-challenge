import { MOCK_TOPICS } from "../data/mockTopics";
import type { TopicsResponse } from "../data/mockTopics";

const API_URL = import.meta.env.VITE_API_URL;

export const getTopics = async (): Promise<TopicsResponse> => {
  if (!API_URL) {
    return MOCK_TOPICS;
  }

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch topics: ${response.status}`);
  }

  const data: TopicsResponse = await response.json();

  return data;
};
