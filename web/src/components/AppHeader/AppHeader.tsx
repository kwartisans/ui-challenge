import type { ReactNode } from 'react';
import styles from './AppHeader.module.css';

interface AppHeaderProps {
  title: string;
  subtitle: string;
  /** Content shown under the title, e.g. the search field. */
  children?: ReactNode;
}

export function AppHeader({ title, subtitle, children }: AppHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">
            {title.charAt(0)}
          </span>
          <div>
            <p className={styles.title}>{title}</p>
            <h1 className={styles.subtitle}>{subtitle}</h1>
          </div>
        </div>
        {children}
      </div>
    </header>
  );
}
