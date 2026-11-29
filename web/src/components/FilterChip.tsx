interface FilterChipProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export function FilterChip({ label, isActive, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      className={`filter-chip ${isActive ? 'filter-chip--active' : ''}`}
      aria-pressed={isActive}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
