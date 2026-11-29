import { useEffect, useState } from "react";
import type { Category } from "../data/mockTopics";

import Filter from "./Filter";
import List from "./List";

export type FilterCategory = "All" | Category;

interface MainScreenProps {
  search: string;
  onSearch: (value: string) => void;
}

const MainScreen = ({ search }: MainScreenProps) => {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All");

  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="flex flex-col w-full h-full overflow-hidden gap-6 py-6 px-6 sm:px-12 lg:px-20">
      <Filter selected={selectedCategory} onSelect={setSelectedCategory} />

      <List category={selectedCategory} search={debouncedSearch} />
    </div>
  );
};

export default MainScreen;
