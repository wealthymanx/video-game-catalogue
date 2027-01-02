import { useState, useEffect, Fragment } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [dropDown, setDropdown] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (query === "") {
      setSearchResults([]);
      return;
    }
    const fetchGames = async () => {
      try {
        const response = await fetch(
          `https://api.rawg.io/api/games?key=${import.meta.env.VITE_API_KEY}&page_size=4&ordering=-added&search=${query}`,
        );
        if (!response.ok) {
          throw new Error("Error");
        }
        const gameResults = await response.json();
        setSearchResults(gameResults.results);
      } catch (err) {
        console.error(err);
      }
    };

    const timer = setTimeout(fetchGames, 400);
    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  const navigate = useNavigate();

  const handleDropClick = (game) => {
    navigate(`/game/${game.slug}`, { state: { gameData: game } });
    handleChange("");
  };

  const handleChange = (value) => {
    setDropdown(value.length > 0);
    setQuery(value);
  };

  return (
    <div className="relative w-[450px]">
      <input
        type="search"
        placeholder="Search the catalogue"
        aria-label="Search"
        className="w-full rounded-md border-2 border-zinc-800 bg-zinc-900 p-2 text-gray-200 placeholder:italic placeholder:text-gray-400 focus:border-2 focus:border-accent/90 focus:outline-none"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
      />

      {dropDown && (
        <div className="absolute left-0 top-full z-20 w-full rounded border border-black bg-zinc-900 text-white">
          {searchResults.map((game) => (
            <Fragment key={game.id}>
              {" "}
              <div
                className="flex cursor-pointer items-center gap-3 p-2 hover:bg-gray-400"
                onClick={() => {
                  handleDropClick(game);
                }}
              >
                <img
                  src={game.background_image}
                  alt={game.name}
                  className="size-12 object-cover"
                />
                {game.name}
              </div>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
};
export default SearchBar;
