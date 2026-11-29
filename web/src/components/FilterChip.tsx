interface FilterChipProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export default function FilterChip({
  label,
  isActive,
  onClick,
}: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`h-9 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${
        isActive
          ? "border-navy bg-navy text-white"
          : "border-line bg-white text-ink"
      }`}
    >
      {label}
    </button>
  );
}
