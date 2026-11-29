import { memo } from 'react';
import type { Topic } from '../../data/mockTopics';
import { TopicCard } from '../TopicCard/TopicCard';
import styles from './TopicList.module.css';

interface TopicListProps {
  topics: Topic[];
}

/**
 * Wrapped in `memo`: while the user is typing, the page re-renders on every
 * key, but `topics` stays the same array (thanks to useMemo in the page),
 * so the cards are not redrawn until the filtered list really changes.
 */
export const TopicList = memo(function TopicList({ topics }: TopicListProps) {
  return (
    <ul className={styles.list}>
      {topics.map((topic) => (
        <li key={topic.id}>
          <TopicCard topic={topic} />
        </li>
      ))}
    </ul>
  );
});
