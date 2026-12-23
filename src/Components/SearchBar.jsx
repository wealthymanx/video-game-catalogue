import React, { useState, Fragment } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar = ({ query, setQuery, games }) => {
  const [dropDown, setDropdown] = useState(false);
  const filteredGames = games?.filter((game) =>
    game.name.toLowerCase().startsWith(query.toLowerCase()),
  );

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
          {filteredGames?.slice(0, 4).map((game) => (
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
