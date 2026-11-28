import { TopicCardSkeleton } from '../TopicCardSkeleton/TopicCardSkeleton';
import styles from './TopicList.module.css';

interface TopicListSkeletonProps {
  count?: number;
}

/** Loading placeholder that uses the same grid as TopicList, so nothing jumps. */
export function TopicListSkeleton({ count = 4 }: TopicListSkeletonProps) {
  return (
    <ul className={styles.list} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <TopicCardSkeleton />
        </li>
      ))}
    </ul>
  );
}
