import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";

interface SearchProps {
  search: string;
  onSearch: (value: string) => void;
}

const Search = ({ search, onSearch }: SearchProps) => {
  return (
    <div className="rounded-2xl bg-white px-4 items-center gap-2 border flex overflow-hidden w-full">
      <HugeiconsIcon icon={Search01Icon} size={26} />

      <input
        type="text"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search topics, e.g. dismissal"
        className="focus:outline-none py-4 w-full h-full"
      />
    </div>
  );
};

export default Search;
