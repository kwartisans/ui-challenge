interface FilterChipProps {
    label: string
    isActive: boolean
    onClick: () => void
}

export function FilterChip({ label, isActive, onClick }: FilterChipProps) {
    return (
        <button
            type="button"
            className={`chip${isActive ? ' chip--active' : ''}`}
            aria-pressed={isActive} // announces the selected chip to screen readers
            onClick={onClick}
        >
            {label}
        </button>
    )
}