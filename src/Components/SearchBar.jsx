import { useState, useEffect, Fragment } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [dropDown, setDropdown] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (query === "") {
      setSearchResults([])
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
        className="p-2 text-gray-200 bg-slate-950 border-2 border-gray-800 w-full rounded-md focus:outline-none focus:border-2 focus:border-accent/90 placeholder:text-gray-400 placeholder:italic"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
      />

      {dropDown && (
        <div className="absolute top-full left-0 z-20 border rounded w-full border-black bg-gray-900 text-white">
          {searchResults.map((game) => (
            <Fragment key={game.id}>
              {" "}
              <div
                className="hover:bg-gray-400 cursor-pointer flex items-center gap-3 p-2"
                onClick={() => {
                  handleDropClick(game);
                }}
              >
                <img
                  src={game.background_image}
                  alt={game.name}
                  className="size-12 object-cover rounded"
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
