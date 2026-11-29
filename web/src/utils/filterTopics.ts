import type { Category, Topic } from '../data/mockTopics';

/** Every category the user can filter by, in the order shown in the chips. */
export const CATEGORIES: readonly Category[] = [
  'Labour',
  'Land',
  'Family',
  'Business',
];

export type CategoryFilter = Category | 'All';

/**
 * Keeps topics that are in the selected category AND whose title or summary
 * contains the search text (case-insensitive). A pure function, so it is easy
 * to test and to reuse.
 */
export function filterTopics(
  topics: Topic[],
  category: CategoryFilter,
  searchText: string,
): Topic[] {
  const query = searchText.trim().toLowerCase();

  return topics.filter((topic) => {
    const matchesCategory = category === 'All' || topic.category === category;
    const matchesSearch =
      query === '' ||
      topic.title.toLowerCase().includes(query) ||
      topic.summary.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
}
