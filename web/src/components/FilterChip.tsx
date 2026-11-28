import './FilterChip.css'

interface FilterChipProps {
  label: string
  selected: boolean
  onClick: () => void
}

export function FilterChip({ label, selected, onClick }: FilterChipProps) {
  const className = selected
    ? 'filter-chip filter-chip--selected'
    : 'filter-chip'

  return (
    <button
      type="button"
      className={className}
      aria-pressed={selected}
      onClick={onClick}
    >
      {label}
    </button>
  )
}