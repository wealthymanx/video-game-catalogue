import { format } from "date-fns";
import { Rating } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function GameCard({ gameData }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/game/${gameData.slug}`, { state: { gameData } });
  };

  return (
    <div
      className=" flex flex-col flex-nowrap justify-center rounded-md
        bg-gray-800 shadow-lg cursor-pointer border-2 border-transparent
        hover:scale-100 transition-all duration-200 hover:shadow-2xl hover:-translate-y-2 hover:border-accent"
      onClick={handleCardClick}
    >
   
      <div>
        <img
          className="!w-full !h-48 flex object-cover rounded-t-md"
          src={gameData.background_image}
          alt={gameData.name}
        />
      </div>
         <div className="h-10 flex items-center justify-center">
        <h1 className="text-md font-medium text-white text-center pt-1 truncate">
          {gameData.name}
        </h1>
      </div>
      <div className="flex flex-col items-center">
        <Rating
          name="half-rating"
          value={gameData.rating}
          precision={0.5}
          className="!text-accent p-1"
          readOnly
        />
        </div>
        <div>
        <p className="text-gray-300 text-xs text-center p-1">
          {" "}
          {gameData.released ? format(gameData.released, "yyyy") : "TBA"}{" "}
        </p>
      </div>
    </div>
  );
}
