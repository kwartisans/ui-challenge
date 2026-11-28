import type { Topic } from '../../data/mockTopics';
import { TopicCard } from '../TopicCard/TopicCard';
import styles from './TopicList.module.css';

interface TopicListProps {
  topics: Topic[];
}

export function TopicList({ topics }: TopicListProps) {
  return (
    <ul className={styles.list}>
      {topics.map((topic) => (
        <li key={topic.id}>
          <TopicCard topic={topic} />
        </li>
      ))}
    </ul>
  );
}
