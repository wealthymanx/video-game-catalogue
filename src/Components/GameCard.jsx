import { format } from "date-fns";
import { Rating } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function GameCard({ gameData }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/game/${gameData.slug}`, { state: { gameData } });
  };

  const smallImage = gameData.background_image?.replace(
    "media/",
    "media/crop/600/400/",
  );

  return (
    <div
      className="flex cursor-pointer flex-col flex-nowrap justify-center overflow-hidden rounded-md border border-zinc-800 bg-zinc-900 shadow-lg"
      onClick={handleCardClick}
    >
      <div>
        <img
          className="flex aspect-video !w-full rounded-t-sm object-cover ring-black/50 transition-all duration-200 hover:-translate-y-2 hover:scale-105 hover:opacity-80 hover:shadow-2xl"
          src={smallImage}
          alt={gameData.name}
        />
      </div>
      <div className="items-left mb-1 px-2 pt-2">
        <h1 className="truncate text-left text-base font-medium text-white">
          {gameData.name}
        </h1>
      </div>
      <div className="flex justify-between p-2">
        <p className="text-left text-xs text-zinc-400">
          {" "}
          {gameData.released ? format(gameData.released, "yyyy") : "TBA"}{" "}
        </p>
        <Rating
          name="half-rating"
          value={gameData.rating}
          precision={0.5}
          className="!text-sm !text-accent [&_.MuiRating-iconEmpty]:text-zinc-500"
          readOnly
        />
      </div>
    </div>
  );
}
