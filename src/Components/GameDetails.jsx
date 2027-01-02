import { useParams, useLocation } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { Rating } from "@mui/material";
import { WishListContext } from "../Context/WishListContext.jsx";

export default function GameDetails() {
  const { slug } = useParams();
  const { addToWishList, wishList, removeFromWishList } =
    useContext(WishListContext);
  const location = useLocation();
  const passedGameData = location.state?.gameData;

  const [gameData, setGameData] = useState(passedGameData || null);
  const [loading, setLoading] = useState(!passedGameData);
  const [expanded, setExpanded] = useState(false);
  const [screenshots, setScreenshots] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (passedGameData) {
      setGameData(passedGameData);
      setLoading(false);
    }
  }, [slug, passedGameData]);

  useEffect(() => {
    const fetchGameDetails = async () => {
      const response = await fetch(
        `https://api.rawg.io/api/games/${slug}?key=${import.meta.env.VITE_API_KEY}`,
      );

      const data = await response.json();
      setGameData(data);
      setLoading(false);
    };
    fetchGameDetails();
  }, [slug]);

  useEffect(() => {
    const fetchScreenshots = async () => {
      const response = await fetch(
        `https://api.rawg.io/api/games/${slug}/screenshots?key=${import.meta.env.VITE_API_KEY}`,
      );
      const data = await response.json();
      setScreenshots(data.results);
      setSelectedIndex(0);
    };
    fetchScreenshots();
  }, [slug]);

  if (loading) {
    return <p className="text-md text-accent">Loading data</p>;
  }

  const isSaved = wishList.some((savedGame) => gameData.id === savedGame.id);
  const englishDescription = gameData.description_raw?.split("Español")[0];
  const mainImage =
    screenshots[selectedIndex]?.image ?? gameData.background_image;

  return (
    <div className="relative flex-1 overflow-hidden">
      <img
        src={gameData.background_image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-60 blur-sm"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950"></div>

      <div className="relative z-10 mx-auto mt-4 max-w-5xl px-4">
        <div className="grid grid-cols-[1fr_20rem] items-start gap-4">
          {" "}
          {/* 1fr takes up remaining space, 20rem = 320px on the right*/}
          {/* column 1: cover */}
          <div>
            <img
              src={mainImage}
              alt={gameData.name}
              className="shadow-3xl aspect-video object-cover ring-1 ring-black/50"
            />
            <div className="thumb-strip mt-2 flex gap-2 overflow-x-auto pb-2">
              {screenshots.map((shot, index) => (
                <img
                  key={shot.id}
                  src={shot.image}
                  alt="game screenshots"
                  className={`aspect-video w-1/5 shrink-0 cursor-pointer object-cover hover:opacity-80 ${selectedIndex === index ? "border border-white" : "border-none opacity-50"}`}
                  onClick={(e) => {
                    setSelectedIndex(index);
                    e.target.scrollIntoView({
                      behavior: "smooth",
                      block: "nearest", // nearest = dont jump the page when scrolling
                    });
                  }}
                />
              ))}
            </div>
            <p
              className={`mt-4 text-xs text-zinc-300 ${expanded ? "" : "line-clamp-5"}`}
            >
              {englishDescription}
            </p>
            {englishDescription && (
              <button
                className="pb-4 text-xs text-accent hover:underline"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Show less" : "Read more"}
              </button>
            )}
          </div>
          {/* column 2: info */}
          <div className="border border-zinc-800 bg-zinc-900/70">
            <div className="flex items-center">
              <img
                src={gameData.background_image}
                alt=""
                className="ring-1 ring-black/50"
              />
            </div>
            <div className="flex flex-col gap-3 p-4">
              <h1 className="text-3xl font-bold text-white">{gameData.name}</h1>

              <div className="flex items-center">
                <Rating
                  name="half-rating"
                  value={gameData.rating}
                  precision={0.5}
                  className="!text-3xl !text-accent [&_.MuiRating-iconEmpty]:text-zinc-500"
                  readOnly
                />
                <span className="text-zinc-400">
                  {gameData.rating?.toFixed(1)}
                </span>
              </div>
              <div>
                <button
                  className="w-full shrink-0 rounded-lg bg-accent py-2 text-sm font-medium text-zinc-900"
                  onClick={() =>
                    isSaved
                      ? removeFromWishList(gameData)
                      : addToWishList(gameData)
                  }
                >
                  {isSaved ? "Remove from Wishlist" : "Add to Wishlist"}
                </button>
              </div>
              <p className="text-xs text-zinc-200">
                <span className="font-medium text-zinc-400">Stores: </span>{" "}
                {gameData.stores?.map((s) => s.store.name).join(", ")}
              </p>
              <p className="text-xs text-gray-200">
                <span className="text-xs font-medium text-zinc-400">
                  Genre:{" "}
                </span>
                {gameData.genres?.map((genre) => genre.name).join(", ")}
              </p>
              <p className="text-xs text-zinc-200">
                <span className="text-xs font-medium text-zinc-400">
                  Platforms:{" "}
                </span>{" "}
                {gameData.platforms
                  ?.map((platform) => platform.platform.name)
                  .join(", ")}
              </p>
              <p className="text-xs text-zinc-200">
                <span className="font-medium text-zinc-400">Playtime: </span>
                {gameData.playtime} hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
