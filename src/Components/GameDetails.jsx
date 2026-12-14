import { useParams, useLocation } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { Rating } from "@mui/material";
import { WishListContext } from "../Context/WishListContext.jsx";

export default function GameDetails() {
  const { id } = useParams();
  const { addToWishList, wishList, removeFromWishList } = useContext(WishListContext);
  const location = useLocation();
  const passedGameData = location.state?.gameData;

  const [gameData, setGameData] = useState(passedGameData || null);
  const [loading, setLoading] = useState(!passedGameData);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (passedGameData) {
      setGameData(passedGameData);
      setLoading(false);
    }
  }, [id, passedGameData]);

  useEffect(() => {
    const fetchGameDetails = async () => {
      const response = await fetch(
        `https://api.rawg.io/api/games/${id}?key=${import.meta.env.VITE_API_KEY}`,
      );

      const data = await response.json();
      setGameData(data);
      setLoading(false);
    };
    fetchGameDetails();
  }, [id]);

  if (loading) {
    return <p>Loading data</p>;
  }
  
  const isSaved = wishList.some((savedGame) => gameData.id === savedGame.id);

  return (
    <div className="max-w-4xl mx-auto mt-8 rounded-lg border-4 border-purple-600 overflow-hidden shadow-2xl">
      <img
        src={gameData.background_image}
        alt={gameData.name}
        className="w-full h-96 object-cover"
      />
      <div className="p-6 bg-gray-900">
        <h1 className="text-purple-500 text-3xl font-bold">{gameData.name}</h1>

        <button
          className="px-4 py-2 mt-6 rounded-lg font-bold text-white
            bg-gradient-to-r from-purple-500 to-cyan-500
            hover:from-purple-400 hover:to-cyan-400 transition-all duration-200
            "
          onClick={() => (isSaved) ? removeFromWishList(gameData) : addToWishList(gameData)}
        >
          {isSaved ? "Remove from wishlist" : "Add to wishlist"}
        </button>

        <Rating
          name="half-rating"
          value={gameData.rating}
          precision={0.5}
          readOnly
        />
        <p className="text-cyan-400 text-sm pb-2">
          Stores: {gameData.stores?.map((s) => s.store.name).join(", ")}
        </p>
        <p className="text-cyan-400 text-sm pb-2">
          Genre: {gameData.genres?.map((genre) => genre.name).join(", ")}
        </p>
        <p className="text-cyan-400 text-sm pb-2">
          Platforms:{" "}
          {gameData.platforms
            ?.map((platform) => platform.platform.name)
            .join(", ")}
        </p>
        <p className="text-cyan-400 text-sm pb-2">
          Playtime: {gameData.playtime} hours
        </p>
        <p
          className={`text-cyan-400 text-sm ${expanded ? "" : "line-clamp-4"}`}
        >
          {gameData.description_raw}
        </p>
        {gameData.description_raw && (
          <button
            className="text-purple-400 text-sm hover:underline pb-2"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    </div>
  );
}
