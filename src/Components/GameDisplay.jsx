import GameCard from "./GameCard";
import { useState } from "react";
import { sortGames, SortOptions } from "../utils";

const GameDisplay = ({ games }) => {
  const [sortBy, setSortBy] = useState("popular");
  const [selectedGenre, setSelectedGenre] = useState("all");

  const sortedGames = sortGames(games, sortBy);

  const filteredGames = sortedGames.filter(
    (game) =>
      selectedGenre === "all" ||
      game.genres?.some((genre) => genre.name === selectedGenre),
  );

  const genreOptions = [
    ...new Set(
      games?.flatMap((game) => game.genres).map((genre) => genre.name),
    ),
  ];

  return (
    <div>
      <div className="px-8 mb-4 pt-2">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="p-2 text-white bg-slate-950 rounded-lg border-2 border-gray-800 focus:outline-none focus:border-accent/90"
        >
          <option value="popular" hidden>
            Filter by
          </option>
          {SortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.name}
            </option>
          ))}
        </select>
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="p-2 ml-2 text-white bg-slate-950 rounded-lg border-2 border-gray-800 focus:outline-none focus:border-accent/90"
        >
          <option value="all">All genres</option>
          {genreOptions.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-5 w-full px-8 max-w-[2000px] pl-8">
        {games
          ? filteredGames.map((game) => (
              <GameCard key={game.id} gameData={game} />
            ))
          : "Loading games!"}
      </div>
    </div>
  );
};
export default GameDisplay;
