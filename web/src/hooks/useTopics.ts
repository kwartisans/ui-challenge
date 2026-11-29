import { useCallback, useEffect, useState } from 'react'
import type { Topic } from '../data/mockTopics'
import { fetchTopics } from '../api/topicsApi'

// One "status" value instead of several booleans (isLoading, isError...),
// so impossible combinations (loading AND error) cannot exist.
type State =
    | { status: 'loading' }
    | { status: 'error' }
    | { status: 'success'; topics: Topic[] }

export function useTopics() {
    const [state, setState] = useState<State>({ status: 'loading' })
    // Changing this number re-runs the effect below. That is how "Retry" works.
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        let cancelled = false // if the component unmounts before the data arrives, ignore the result
        fetchTopics()
            .then((res) => !cancelled && setState({ status: 'success', topics: res.topics }))
            .catch(() => !cancelled && setState({ status: 'error' }))
        return () => {
            cancelled = true // cleanup runs on unmount and before every re-run
        }
    }, [attempt])

    const retry = useCallback(() => {
        setState({ status: 'loading' }) // show the skeletons again straight away
        setAttempt((n) => n + 1) // trigger the effect -> fetch again
    }, [])

    return { state, retry }
}