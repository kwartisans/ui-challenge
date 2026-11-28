import type { Topic } from '../../data/mockTopics';
import { formatDate, pluralize } from '../../utils/format';
import { BookIcon, ClockIcon, QuestionIcon, StarIcon } from '../Icons/Icons';
import styles from './TopicCard.module.css';

interface TopicCardProps {
  topic: Topic;
}

export function TopicCard({ topic }: TopicCardProps) {
  const { category, title, summary, lawReference, isPopular, questionCount, updatedAt } =
    topic;

  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <span className={styles.categoryTag} data-category={category}>
          {category}
        </span>
        {isPopular && (
          <span className={styles.popularBadge}>
            <StarIcon className={styles.star} />
            Popular
          </span>
        )}
      </div>

      <h2 className={styles.title}>{title}</h2>
      <p className={styles.summary}>{summary}</p>

      <p className={styles.lawReference}>
        <BookIcon className={styles.lawIcon} />
        <span className={styles.lawText}>{lawReference}</span>
      </p>

      {(questionCount !== undefined || updatedAt !== undefined) && (
        <div className={styles.meta}>
          {questionCount !== undefined && (
            <span className={styles.metaItem}>
              <QuestionIcon size={12} />
              {pluralize(questionCount, 'question')}
            </span>
          )}
          {updatedAt !== undefined && (
            <span className={styles.metaItem}>
              <ClockIcon size={12} />
              Updated <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
            </span>
          )}
        </div>
      )}
    </article>
  );
}
