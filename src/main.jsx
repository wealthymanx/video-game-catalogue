import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Wishlist from "./Components/Wishlist";
import Library from "./Components/Library";
import GameDetails from "./Components/GameDetails";
import Layout from "./Components/Layout";
import NoPageFound from "./Components/NoPageFound";
import { WishlistProvider } from "./Context/WishListContext";
// checks url, picks the page
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <App /> },
      { path: "/library", element: <Library /> },
      { path: "/wishlist", element: <Wishlist /> },
      { path: "/game/:slug", element: <GameDetails /> },
      { path: "*", element: <NoPageFound /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
// provider wraps the router to give context(the wishlist) to all components
root.render(
  <WishlistProvider>
    <RouterProvider router={router} />
  </WishlistProvider>,
);

