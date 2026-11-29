import { MOCK_TOPICS, type TopicsResponse } from '../data/mockTopics'

// Simulates a network request. To use a real API, replace the body with:
//   const res = await fetch('https://api.example.com/topics')
//   return res.json() as Promise<TopicsResponse>
export async function fetchTopics(): Promise<TopicsResponse> {
  // 600 ms fake delay so loading skeletons are visible during development
  await new Promise((resolve) => setTimeout(resolve, 600))
  return MOCK_TOPICS
}
