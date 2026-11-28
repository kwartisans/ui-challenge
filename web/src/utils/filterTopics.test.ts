import { describe, expect, it } from 'vitest';
import { MOCK_TOPICS } from '../data/mockTopics';
import { filterTopics } from './filterTopics';

const topics = MOCK_TOPICS.topics;

describe('filterTopics', () => {
  it('returns every topic for "All" and an empty search', () => {
    expect(filterTopics(topics, 'All', '')).toHaveLength(topics.length);
  });

  it('keeps only topics in the selected category', () => {
    const result = filterTopics(topics, 'Land', '');

    expect(result.length).toBeGreaterThan(0);
    expect(result.every((topic) => topic.category === 'Land')).toBe(true);
  });

  it('matches the title, ignoring case and extra spaces', () => {
    const result = filterTopics(topics, 'All', '  DISMISSAL ');

    expect(result.map((topic) => topic.title)).toEqual(['Dismissal without notice']);
  });

  it('matches words that only appear in the summary', () => {
    const result = filterTopics(topics, 'All', 'RDB');

    expect(result.map((topic) => topic.title)).toEqual(['Registering a new company']);
  });

  it('combines category and search', () => {
    expect(filterTopics(topics, 'Family', 'dismissal')).toEqual([]);
  });
});
