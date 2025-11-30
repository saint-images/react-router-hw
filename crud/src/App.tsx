import { createBrowserRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainPage from "./components/MainPage.tsx";
import CreatePage from "./components/CreatePage.tsx";
import ViewPage from "./components/ViewPage.tsx";
import './App.css';

function Layout() {
  return (
    <div className="app">
      <Outlet />
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <MainPage />
      },
      {
        path: "posts",
        children: [
          {
            index: true,
            element: <MainPage />,
          },
          {
            path: "new",
            element: <CreatePage />,
          },
          {
            path: ":id",
            element: <ViewPage />
          },
        ]
      }
    ],
  }
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
