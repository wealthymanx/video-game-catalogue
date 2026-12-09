import SearchBar from "./SearchBar";

export default function Header({ query, setQuery, games }) {
  return (
    <header className="flex w-full z-10 p-4 bg-slate-950 items-center justify-between border-b-2 border-purple-600">
      <h1 className="p-4 text-3xl text-white bg-gradient-to-r from-purple-400 to-cyan-500 font-bold">
        Game Catalogue
      </h1>
      <SearchBar query={query} setQuery={setQuery} games={games} />
    </header>
  );
}
