import { NavLink } from "react-router-dom";
import { NavItems, navClasses } from "../utils";

export default function SideNav() {
  return (
    <nav className="flex flex-col bg-slate-950 border-r-2 border-gray-900 w-40 shrink-0 text-sm  font-medium border-b sticky top-[68.8px] h-[calc(100vh-68.8px)]">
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
