export const NavItems = [
  { name: "Home", href: "/" },
  //{ name: "Library", href: "/library" },
  { name: "Wishlist", href: "/wishlist" },
];
export function navClasses(isActive) {
  return isActive
    ? "block px-6 py-2 text-accent text-left bg-accent/30"
    : "block px-6 py-2 text-gray-100 text-left transition-colors duration-200 hover:bg-accent/90";
}

export const SortOptions = [
  { name: "Popular", value: "default" },
  { name: "Rating", value: "rating" },
  { name: "Newest", value: "release_date_newest" },
  { name: "Oldest", value: "release_date_oldest" },
];

export function sortGames(games, sortBy) {
  if (!games) return [];

  switch (sortBy) {
    case "rating":
      return [...games].sort((a, b) => b.rating - a.rating);

    case "release_date_newest":
      return [...games].sort(
        (a, b) => new Date(b.released) - new Date(a.released),
      );
    case "release_date_oldest":
      return [...games].sort(
        (a, b) => new Date(a.released) - new Date(b.released),
      );

    default:
      return games;
  }
}
