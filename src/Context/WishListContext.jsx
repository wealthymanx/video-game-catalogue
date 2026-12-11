import { createContext } from "react";
import { useState } from "react";

export const WishListContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishList, setWishlist] = useState([]);

  function addToWishList(game) {
    if (wishList.some((savedGame) => game.id === savedGame.id)){
      return;
    }
    setWishlist([...wishList, game]);
    
  }

  return (
    <WishListContext.Provider value={{ wishList, addToWishList }}>
      {children}
    </WishListContext.Provider>
  );
}
