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
      <div className="mb-2 pl-4 pt-2">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-lg border-2 border-zinc-800 bg-zinc-950 p-1 text-sm text-white focus:border-accent/90 focus:outline-none"
        >
          <option value="popular" hidden>
            Sort by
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
          className="rounded-lg border-2 border-zinc-800 bg-zinc-950 p-1 text-sm text-white focus:border-accent/90 focus:outline-none"
        >
          <option value="all">All genres</option>
          {genreOptions.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>
      <div className="grid w-full max-w-[2000px] gap-4 px-4 md:grid-cols-2 lg:grid-cols-5">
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
