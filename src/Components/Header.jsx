import SearchBar from "./SearchBar";

export default function Header({ query, setQuery, games }) {
  return (
    <header className="flex w-full z-10 px-6 py-3 bg-slate-950 items-center border-b-2 border-gray-900">
      <h1 className="text-left flex-1 text-2xl text-white font-bold">Game Catalogue</h1>
      <SearchBar query={query} setQuery={setQuery} games={games} />
      <div className="flex-1"></div>
    </header>
  );
}
