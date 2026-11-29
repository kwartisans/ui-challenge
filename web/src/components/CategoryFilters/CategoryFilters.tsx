import { CATEGORIES, type CategoryFilter } from '../../utils/filterTopics';
import { FilterChip } from '../FilterChip/FilterChip';
import styles from './CategoryFilters.module.css';

const FILTER_OPTIONS: readonly CategoryFilter[] = ['All', ...CATEGORIES];

interface CategoryFiltersProps {
  selected: CategoryFilter;
  onChange: (category: CategoryFilter) => void;
}

export function CategoryFilters({ selected, onChange }: CategoryFiltersProps) {
  return (
    <div className={styles.row} role="group" aria-label="Filter topics by category">
      {FILTER_OPTIONS.map((option) => (
        <FilterChip
          key={option}
          label={option}
          isSelected={option === selected}
          onSelect={() => onChange(option)}
        />
      ))}
    </div>
  );
}
