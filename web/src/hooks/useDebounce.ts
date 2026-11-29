import { useEffect, useState } from 'react'

// Returns a copy of `value` that only updates after `delay` ms of no changes.
// Used in App to avoid filtering on every single keystroke.
export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer) // cancel the timer if value changes before delay is up
  }, [value, delay])

  return debounced
}
