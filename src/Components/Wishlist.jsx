import { useContext } from 'react';
import { WishListContext } from '../Context/WishListContext.jsx';
import GameDisplay from './GameDisplay';


export default function Wishlist() {
    const { wishList } = useContext(WishListContext);
    return (
          <div>
            <GameDisplay games={wishList}  />
              </div>
    )
}