import styles from './StatusMessage.module.css';

interface StatusMessageProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  /** "alert" announces errors to screen readers immediately. */
  role?: 'status' | 'alert';
}

/** Centered message with an optional button. Used for the error and empty states. */
export function StatusMessage({
  title,
  description,
  actionLabel,
  onAction,
  role = 'status',
}: StatusMessageProps) {
  return (
    <div className={styles.container} role={role}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      {actionLabel && onAction && (
        <button type="button" className={styles.button} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
