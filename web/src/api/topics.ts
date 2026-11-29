import { MOCK_TOPICS, type TopicsResponse } from "../data/mockTopics"

const FAKE_DELAY_MS = 600

export function fetchTopics(): Promise<TopicsResponse> {
    const shoulFail = new URLSearchParams(window.location.search).has('fail')
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shoulFail) {
                reject(new Error('Failed to load Topic'))
            } else {
                resolve(MOCK_TOPICS)
            }
        }, FAKE_DELAY_MS)

    })
}