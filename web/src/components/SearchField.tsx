import searchIcon from '../assets/icons/search.svg';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchField({
  value,
  onChange,
  placeholder = 'Search topics, e.g. dismissal',
}: SearchFieldProps) {
  return (
    <div className="search-field">
      <span className="search-field__icon" aria-hidden="true">
        <img src={searchIcon} alt="" width={15} height={15} />
      </span>
      <input
        id="topics-search"
        name="search"
        type="search"
        className="search-field__input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search legal topics"
      />
      {value.length > 0 && (
        <button
          type="button"
          className="search-field__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}
