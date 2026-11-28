import styles from './FilterChip.module.css';

interface FilterChipProps {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

/** A toggle button; `aria-pressed` tells screen readers which chip is active. */
export function FilterChip({ label, isSelected, onSelect }: FilterChipProps) {
  return (
    <button
      type="button"
      className={styles.chip}
      aria-pressed={isSelected}
      onClick={onSelect}
    >
      {label}
    </button>
  );
}
