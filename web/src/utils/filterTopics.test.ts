import { describe, expect, it } from 'vitest'
import { MOCK_TOPICS } from '../data/mockTopics'
import { filterTopics } from './filterTopics'

const topics = MOCK_TOPICS.topics

describe('filterTopics', () => {
  it('returns every topic when the filter is All and search is empty', () => {
    expect(filterTopics(topics, 'All', '')).toHaveLength(12)
  })

  it('keeps only topics of the selected category', () => {
    const result = filterTopics(topics, 'Land', '')

    expect(result).toHaveLength(3)
    expect(result.every((topic) => topic.category === 'Land')).toBe(true)
  })

  it('searches the title, ignoring capital letters and extra spaces', () => {
    const result = filterTopics(topics, 'All', '  DISMISSAL ')

    expect(result.map((topic) => topic.title)).toEqual(['Dismissal without notice'])
  })
})