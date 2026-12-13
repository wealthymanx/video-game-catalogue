import { useContext } from "react";
import { WishListContext } from "../Context/WishListContext.jsx";
import GameDisplay from "./GameDisplay";

export default function Wishlist() {
  const { wishList, removeFromWishList } = useContext(WishListContext);

  if (wishList.length === 0) {
    return (
      <p className="text-cyan-400 text-center mt-10 text-xl flex-grow">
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
