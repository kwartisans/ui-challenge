import { SearchIcon } from './icons'

interface SearchFieldProps {
    value: string
    onChange: (value: string) => void
}

// "Controlled input": the parent owns the text, this component only displays it and reports changes.
export function SearchField({ value, onChange }: SearchFieldProps) {
    return (
        <label className="search">
            <SearchIcon />
            <input
                type="search"
                className="search__input"
                placeholder="Search topics, e.g. dismissal"
                aria-label="Search topics"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </label>
    )
}