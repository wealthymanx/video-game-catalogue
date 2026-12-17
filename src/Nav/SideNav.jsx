import { NavLink } from "react-router-dom";
import { NavItems, navClasses } from "../utils";

export default function SideNav() {
  return (
    <nav className="flex flex-col bg-slate-950 border-r-2 border-black w-64 shrink-0 text-lg min-h-screen font-medium border-b">
      {NavItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.href}
          className={({ isActive }) => navClasses(isActive)}
        >
          {item.name}
        </NavLink>
      ))}
    </nav>
  );
}
