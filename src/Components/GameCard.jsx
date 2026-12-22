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
      className=" flex flex-col flex-nowrap justify-center gap-1 rounded-lg
        bg-gray-800 shadow-lg cursor-pointer mt-2 
        hover:scale-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:bg-accent/90"
      onClick={handleCardClick}
    >
      <div className="h-12 flex items-center justify-center">
        <h1 className="text-sm font-medium text-white text-center">
          {gameData.name}
        </h1>
      </div>
      <div>
        <img
          className="!w-full !h-48 flex object-cover rounded-sm"
          src={gameData.background_image}
          alt={gameData.name}
        />
      </div>
      <div className="flex flex-col items-center py-1">
        <Rating
          name="half-rating"
          value={gameData.rating}
          precision={0.5}
          readOnly
        />
        </div>
        <div>
        <p className="text-gray-300 text-xs pb-1 text-center">
          Released:{" "}
          {gameData.released ? format(gameData.released, "PPP") : "TBA"}{" "}
        </p>
      </div>
    </div>
  );
}
