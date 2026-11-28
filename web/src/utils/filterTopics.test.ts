import { describe, expect, it } from 'vitest'
import { MOCK_TOPICS } from '../data/mockTopics'
import { filterTopics } from './FilterTopics'

const topics = MOCK_TOPICS.topics

describe('filterTopics', () => {
  it('returns every topic for All with an empty search', () => {
    expect(filterTopics(topics, 'All', '')).toHaveLength(12)
  })

  it('keeps only topics from the chosen category', () => {
    const result = filterTopics(topics, 'Labour', '')

    expect(result).toHaveLength(3)
    expect(result.every((topic) => topic.category === 'Labour')).toBe(true)
  })

  it('searches the title and ignores upper and lower case', () => {
    const result = filterTopics(topics, 'All', 'DISMISSAL')

    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Dismissal without notice')
  })

  it('searches the summary too', () => {
    const result = filterTopics(topics, 'All', 'RDB')

    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Registering a new company')
  })

  it('combines the category and the search', () => {
    expect(filterTopics(topics, 'Land', 'lease')).toHaveLength(1)
    expect(filterTopics(topics, 'Labour', 'lease')).toHaveLength(0)
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterTopics(topics, 'All', 'zzz')).toEqual([])
  })
})