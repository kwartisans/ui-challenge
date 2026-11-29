import { useEffect, useState } from 'react'
import { fetchTopics } from '../api/topics'
import type { Topic } from '../data/mockTopics'

type TopicsState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; topics: Topic[] }

export function useTopics() {
  const [state, setState] = useState<TopicsState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    fetchTopics()
      .then((data) => {
        if (!ignore) setState({ status: 'success', topics: data.topics })
      })
      .catch(() => {
        if (!ignore) {
          setState({
            status: 'error',
            message: "We couldn't load topics. Please try again.",
          })
        }
      })

    return () => {
      ignore = true
    }
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }

  return { state, retry }
}