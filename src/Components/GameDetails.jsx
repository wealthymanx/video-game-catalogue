import { useParams, useLocation } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { Rating } from "@mui/material";
import { WishListContext } from "../Context/WishListContext.jsx";

export default function GameDetails() {
  const { id } = useParams();
  const { addToWishList, wishList, removeFromWishList } =
    useContext(WishListContext);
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
        `https://api.rawg.io/api/games/${gameData.slug}?key=${import.meta.env.VITE_API_KEY}`,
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
  const englishDescription = gameData.description_raw?.split("Español")[0];

  return (
    <div className="relative overflow-hidden flex-1">
      <img
        src={gameData.background_image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-10"
      />

      <div className=" relative max-w-5xl mx-auto px-4 mt-4 z-10">
        <div className="flex gap-4 items-start">
          {/* column 1: cover */}
          <img
            src={gameData.background_image}
            alt={gameData.name}
            className="aspect-[4/3] object-cover rounded-lg shadow-2xl ring-1 ring-black/50 w-1/3"
          />

          {/* column 2: info */}
          <div className="flex-1">
            <h1 className="text-white text-3xl font-bold">{gameData.name}</h1>
            <button
              className="p-4 mt-6 rounded-lg text-gray-900
            bg-accent
            "
              onClick={() =>
                isSaved ? removeFromWishList(gameData) : addToWishList(gameData)
              }
            >
              {isSaved ? "Remove from wishlist" : "Wishlist"}
            </button>
            <Rating
              name="half-rating"
              value={gameData.rating}
              precision={0.5}
              readOnly
            />

            <p className="text-gray-300 text-sm pb-2">
              Stores: {gameData.stores?.map((s) => s.store.name).join(", ")}
            </p>
            <p className="text-gray-300 text-sm pb-2">
              Genre: {gameData.genres?.map((genre) => genre.name).join(", ")}
            </p>
            <p className="text-gray-300 text-sm pb-2">
              Platforms:{" "}
              {gameData.platforms
                ?.map((platform) => platform.platform.name)
                .join(", ")}
            </p>
            <p className="text-gray-300 text-sm pb-2">
              Playtime: {gameData.playtime} hours
            </p>
            <p
              className={`text-gray-400 text-sm ${expanded ? "" : "line-clamp-4"}`}
            >
              {englishDescription}
            </p>
            {englishDescription && (
              <button
                className="text-accent text-sm hover:underline pb-2"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Show less" : "Read more"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
