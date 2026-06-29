import { Outlet } from "react-router";
import NavBar from "../components/NavBar/NavBar";

const Root = () => {
  return (
    <div>
      <header>
        <NavBar></NavBar>
      </header>
      <Outlet></Outlet>
    </div>
  );
};

export default Root;
