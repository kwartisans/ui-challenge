import SearchField from "./SearchField";

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function Header({ search, onSearchChange }: HeaderProps) {
  return (
    <header className="bg-navy px-6 pt-14 pb-6">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3">
          <div
            className="flex size-10 items-center justify-center rounded-lg bg-brand text-xl font-bold text-navy"
            aria-hidden="true"
          >
            M
          </div>
          <div>
            <h1 className="text-lg leading-tight font-bold text-white">
              Mbaza Ubutabera
            </h1>
            <p className="text-[13px] text-white/70">Legal topics</p>
          </div>
        </div>

        <div className="mt-4">
          <SearchField value={search} onChange={onSearchChange} />
        </div>
      </div>
    </header>
  );
}
