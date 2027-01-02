import { useContext } from "react";
import { WishListContext } from "../Context/WishListContext.jsx";
import GameDisplay from "./GameDisplay";

export default function Wishlist() {
  const { wishList, removeFromWishList } = useContext(WishListContext);

  if (wishList.length === 0) {
    return (
      <p className="mt-10 flex-grow text-center text-xl text-gray-400">
        Your wishlist is empty!
      </p>
    );
  }
  return (
    <div>
      <GameDisplay games={wishList} />
    </div>
  );
}
