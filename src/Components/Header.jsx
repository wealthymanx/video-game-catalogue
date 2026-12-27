import SearchBar from "./SearchBar";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const homeClick = () => {
    navigate("/");
  };

  return (
    <header className="flex w-full z-10 px-6 py-3 bg-slate-950 items-center border-b-2 border-gray-900 sticky top-0">
      <h1
        className="text-left flex-1 text-2xl text-white font-bold hover:text-accent cursor-pointer"
        onClick={homeClick}
      >
        Game Catalogue
      </h1>
      <SearchBar />
      <div className="flex-1"></div>
    </header>
  );
}
