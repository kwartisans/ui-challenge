import { describe, expect, it } from 'vitest';
import { MOCK_TOPICS } from '../data/mockTopics';
import { parseTopicsResponse } from './topicsApi';

describe('parseTopicsResponse', () => {
  it('accepts the { count, topics } shape', () => {
    expect(parseTopicsResponse(MOCK_TOPICS).topics).toHaveLength(12);
  });

  it('accepts a plain array of topics', () => {
    expect(parseTopicsResponse(MOCK_TOPICS.topics).count).toBe(12);
  });

  it('throws a clear error for anything else', () => {
    expect(() => parseTopicsResponse({ data: [] })).toThrow(
      'Unexpected response format from the topics API',
    );
    expect(() => parseTopicsResponse(null)).toThrow();
  });
});
