import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./App.css";
import HomePage from "./components/HomePage";
import DriftPage from "./components/DriftPage";
import ForzaPage from "./components/ForzaPage";
import TimeAttackPage from "./components/TimeAttackPage";
import Main from "./components/Main.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/drift",
        element: <DriftPage />,
      },
      {
        path: "/timeattack",
        element: <TimeAttackPage />,
      },
      {
        path: "/forza",
        element: <ForzaPage />,
      },
    ]
  },
]);

export default function App() {
  return (
    <RouterProvider router={router} />
  );
}
