import './SearchField.css'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
}

export function SearchField({ value, onChange }: SearchFieldProps) {
  return (
    <label className="search-field">
      <svg
        className="search-field__icon"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="16.5" y1="16.5" x2="21" y2="21" />
      </svg>
      <input
        className="search-field__input"
        type="search"
        placeholder="Search topics, e.g. dismissal"
        aria-label="Search topics"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}