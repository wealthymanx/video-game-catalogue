import Header from "./Header";
import SideNav from "../Nav/SideNav";
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [query, setQuery] = useState("");
  const [games, setGames] = useState(null);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch(
          `https://api.rawg.io/api/games?key=${import.meta.env.VITE_API_KEY}&page_size=30&page=${page}`,
        );
        if (!response.ok) {
          throw new Error("Error");
        }
        const gameResults = await response.json();
        setGames((prev) => [...(prev ?? []), ...gameResults.results]);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchGames();
  }, [page]);

  return (
    <div>
      <Header query={query} setQuery={setQuery} games={games} />
      <div className="flex min-h-screen">
        <SideNav />
        <Outlet context={{ games: games , setPage: setPage}} />
      </div>
    </div>
  );
}
