import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import MobileBar from "./MobileBar";
import Player from "./Player";

const Layout = () => (
  <div className="app-shell">
    <Sidebar />
    <MobileBar />
    <main className="main-content">
      <Outlet />
    </main>
    <Player />
  </div>
);

export default Layout;