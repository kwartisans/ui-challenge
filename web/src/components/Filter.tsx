import type { FilterCategory } from "./MainScreen";

interface FilterProps {
  selected: FilterCategory;
  onSelect: (category: FilterCategory) => void;
}

const categories: FilterCategory[] = [
  "All",
  "Labour",
  "Land",
  "Family",
  "Business",
];

const Filter = ({ selected, onSelect }: FilterProps) => {
  return (
    <div className="flex w-full overflow-y-hidden min-h-fit overflow-x-auto sm:pb-0 h-fit pb-4 gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`px-6 cursor-pointer py-2 min-h-fit rounded-full border border-black/10 text-base whitespace-nowrap transition-colors ${
            selected === category
              ? "bg-primary text-white"
              : "bg-white text-black hover:bg-primary/10"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Filter;
