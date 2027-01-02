import { NavLink } from "react-router-dom";
import { NavItems, navClasses } from "../utils";

export default function SideNav() {
  return (
    <nav className="sticky top-[68.8px] flex h-[calc(100vh-68.8px)] w-56 shrink-0 flex-col border-b border-r-2 border-zinc-800 bg-zinc-950 text-sm font-medium">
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
