import Profile from "./Profile";
import Search from "./Search";

interface HeaderProps {
  search: string;
  onSearch: (value: string) => void;
}

const Header = ({ search, onSearch }: HeaderProps) => {
  return (
    <div className="bg-primary flex flex-col gap-6 h-fit pb-14 px-6 sm:px-12 lg:px-20 pt-28">
      <Profile />
      <Search search={search} onSearch={onSearch} />
    </div>
  );
};

export default Header;
