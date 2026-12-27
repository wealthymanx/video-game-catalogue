import GameDisplay from "./Components/GameDisplay";
import { useOutletContext } from "react-router-dom";

function App() {
  const { games, setPage } = useOutletContext();
  return (
    <div>
      <GameDisplay games={games} />
      <div className="flex justify-center gap-1">
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="p-2 my-2 text-white text-sm bg-slate-950 rounded-lg border-2 border-gray-800 focus:outline-none focus:border-accent/90"
        >
          {" "}
          Load more{" "}
        </button>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="p-2 my-2 text-white text-sm bg-slate-950 rounded-lg border-2 border-gray-800 focus:outline-none focus:border-accent/90"
        >
          Back to top
        </button>
      </div>
    </div>
  );
}
export default App;
