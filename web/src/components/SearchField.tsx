import { Search } from "lucide-react";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchField({ value, onChange }: SearchFieldProps) {
  return (
    <label className="flex h-11 items-center gap-2.5 rounded-xl bg-white px-4 focus-within:ring-2 focus-within:ring-brand">
      <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
      <span className="sr-only">Search topics</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search topics, e.g. dismissal"
        className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
      />
    </label>
  );
}
