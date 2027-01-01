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
    return <p className="text-accent text-md">Loading data</p>;
  }

  const isSaved = wishList.some((savedGame) => gameData.id === savedGame.id);
  const englishDescription = gameData.description_raw?.split("Español")[0];
  const mainImage =
    screenshots[selectedIndex]?.image ?? gameData.background_image;

  return (
    <div className="relative overflow-hidden flex-1">
      <img
        src={gameData.background_image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-60 blur-sm"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950"></div>

      <div className=" relative max-w-5xl px-4 mt-4 z-10 mx-auto">
        <div className="grid grid-cols-[1fr_20rem] gap-4 items-start"> {/* 1fr takes up remaining space, 20rem = 320px on the right*/}
          {/* column 1: cover */}
          
          <div>
            <img
              src={mainImage}
              alt={gameData.name}
              className="aspect-video object-cover shadow-3xl ring-1 ring-black/50"
            />
            <div className="flex overflow-x-auto gap-2 mt-2 thumb-strip pb-2">
              {screenshots.map((shot, index) => (
                <img
                  key={shot.id}
                  src={shot.image}
                  alt="game screenshots"
                  className={`w-1/5 aspect-video object-cover cursor-pointer hover:opacity-80 shrink-0 ${selectedIndex === index ? "border border-white" : "border-none opacity-50"}`}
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
              className={`text-zinc-300 mt-4 text-xs ${expanded ? "" : "line-clamp-5"}`}
            >
              {englishDescription}
            </p>
            {englishDescription && (
              <button
                className="text-accent text-xs hover:underline pb-4"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Show less" : "Read more"}
              </button>
            )}
          </div>
          {/* column 2: info */}
          <div className="bg-zinc-900/70 border border-zinc-800">
            <div className="flex items-center ">
              <img
                src={gameData.background_image}
                alt=""
                className="ring-1 ring-black/50"
              />
            </div>
            <div className="flex flex-col gap-3 p-4">
              <h1 className="text-white text-3xl font-bold">{gameData.name}</h1>

              <div className="flex items-center">
                <Rating 
                  name="half-rating"
                  value={gameData.rating}
                  precision={0.5}
                  className="!text-3xl !text-accent [&_.MuiRating-iconEmpty]:text-zinc-500"
                  readOnly
                />
                <span className="text-zinc-400">{gameData.rating?.toFixed(1)}</span>
              </div>
              <div>
                <button
                  className="rounded-lg text-zinc-900  py-2 font-medium text-sm shrink-0
            bg-accent w-full
            "
                  onClick={() =>
                    isSaved
                      ? removeFromWishList(gameData)
                      : addToWishList(gameData)
                  }
                >
                  {isSaved ? "Remove from Wishlist"  : "Add to Wishlist"}
                </button>
              </div>
              <p className="text-zinc-200 text-xs">
                <span className="text-zinc-400 font-medium">Stores: </span>{" "}
                {gameData.stores?.map((s) => s.store.name).join(", ")}
              </p>
              <p className="text-gray-200 text-xs">
                <span className="text-zinc-400 text-xs font-medium">
                  Genre:{" "}
                </span>
                {gameData.genres?.map((genre) => genre.name).join(", ")}
              </p>
              <p className="text-zinc-200 text-xs">
                <span className="text-zinc-400 text-xs font-medium">
                  Platforms:{" "}
                </span>{" "}
                {gameData.platforms
                  ?.map((platform) => platform.platform.name)
                  .join(", ")}
              </p>
              <p className="text-zinc-200 text-xs">
                <span className="text-zinc-400 font-medium">Playtime: </span>
                {gameData.playtime} hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
