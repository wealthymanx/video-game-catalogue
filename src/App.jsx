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
          className="my-2 rounded-lg border-2 border-zinc-800 bg-zinc-950 p-2 text-sm text-white hover:text-accent focus:border-accent/90 focus:outline-none"
        >
          {" "}
          Load more{" "}
        </button>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
          className="my-2 rounded-lg border-2 border-zinc-800 bg-zinc-950 p-2 text-sm text-white hover:text-accent focus:border-accent/90 focus:outline-none"
        >
          Back to top
        </button>
      </div>
    </div>
  );
}
export default App;
