import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import GamesList from "./pages/GamesList";
import GamePage from "./pages/GamePage";
import HomePage from "./pages/HomePage";
import RulesPage from "./pages/RulesPage";
import Layout from "./components/Layout";
import ScoresPage from "./pages/ScoresPage";
import './index.css';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/games",
        element: <GamesList/>,
      },
      {
        path: "/game/:id",
        element: <GamePage/>
      },
      {
        path: "/rules",
        element: <RulesPage/>
      },
      {
        path: "/scores",
        element: <ScoresPage/>
      }
    ]
}
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);