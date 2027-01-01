import { format } from "date-fns";
import { Rating } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function GameCard({ gameData }) {
  
  const navigate = useNavigate(); 
  
  const handleCardClick = () => {
    navigate(`/game/${gameData.slug}`, { state: { gameData } });
  };

  const smallImage = gameData.background_image?.replace("media/","media/crop/600/400/")

  return (
    <div
      className="flex flex-col flex-nowrap justify-center rounded-md overflow-hidden
        bg-zinc-900 shadow-lg cursor-pointer border border-zinc-800
        "
      onClick={handleCardClick}
    >
      <div>
        <img
          className="flex !w-full object-cover aspect-video rounded-t-sm ring-black/50 hover:scale-105 transition-all duration-200 hover:shadow-2xl hover:-translate-y-2 hover:opacity-80"
          src={smallImage}
          alt={gameData.name}
        />
      </div>
      <div className="items-left px-2 pt-2 mb-1">
        <h1 className="text-base font-medium text-white text-left truncate">
          {gameData.name}
        </h1>
      </div>
      <div className="flex justify-between p-2">
        <p className="text-zinc-400 text-xs text-left">
          {" "}
          {gameData.released ? format(gameData.released, "yyyy") : "TBA"}{" "}
        </p>
        <Rating
          name="half-rating"
          value={gameData.rating}
          precision={0.5}
          className="!text-accent !text-sm [&_.MuiRating-iconEmpty]:text-zinc-500"
          readOnly
        />
      </div>
    </div>
  );
}
