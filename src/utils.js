export const NavItems = [
  { name: "Home", href: "/" },
  { name: "Library", href: "/library" },
  { name: "Wishlist", href: "/wishlist" },
];
export function navClasses(isActive) {
  return isActive
    ? "block p-6 text-cyan-300 bg-purple-900/50 text-center font-bold"
    : "block p-6 text-cyan-400 text-center transition-colors duration-200 hover:bg-cyan-700";
}

export const SortOptions = [
  { name: "Popular", value: "default" },
  { name: "Rating", value: "rating" },
  { name: "Release Date (Newest)", value: "release_date_newest" },
  { name: "Release Date (Oldest)", value: "release_date_oldest" },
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
