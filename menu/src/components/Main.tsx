import Menu from "./Menu.tsx";
import { Outlet } from "react-router";

function Main() {
  return (
    <>
      <Menu />
      <Outlet />
    </>
  );
}

export default Main;