import styles from './TopicCardSkeleton.module.css';

/** Grey placeholder with the same shape as a TopicCard, shown while loading. */
export function TopicCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.bar} ${styles.tag}`} />
      <div className={`${styles.bar} ${styles.title}`} />
      <div className={`${styles.bar} ${styles.line}`} />
      <div className={`${styles.bar} ${styles.lineShort}`} />
      <div className={`${styles.bar} ${styles.law}`} />
    </div>
  );
}
