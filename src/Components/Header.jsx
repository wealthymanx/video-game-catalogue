import SearchBar from "./SearchBar";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const homeClick = () => {
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 flex w-full items-center border-b-2 border-zinc-800 bg-zinc-950 px-6 py-3">
      <h1
        className="flex-1 cursor-pointer text-left text-2xl font-bold text-white hover:text-accent"
        onClick={homeClick}
      >
        Game Catalogue
      </h1>
      <SearchBar />

      <div className="flex-1 text-right">
        <button className="text-white hover:text-accent">Sign In</button>
      </div>
    </header>
  );
}
