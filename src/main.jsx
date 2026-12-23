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
root.render(
  <WishlistProvider>
    <RouterProvider router={router} />
  </WishlistProvider>,
);

