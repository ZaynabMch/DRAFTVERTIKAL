import { Link, useLocation, Outlet } from "react-router-dom";
import logo from "./assets/regionh.png";
import { useState } from "react";


export default function Layout() {
  const [search, setSearch] = useState("");
  const location = useLocation();

  return (
    <div className="vertikal-app">

      {/* SIDEBAR */}
      <aside className="vk-sidebar">
       
        <div className="vk-logo">
  <img src={logo} alt="Region H" className="vk-logo-img" />
</div>

        <div className="vk-nav-section">Oversigt</div>

        <Link
          to="/changes"
          className={`vk-nav-item ${
            location.pathname === "/changes" ? "active" : ""
          }`}
        >
          Ændringer
        </Link>

        <Link to="/patients" className="vk-nav-item">
          Patienter
        </Link>

        <Link to="/dashboard" className="vk-nav-item">
          Ledelsesoverblik
        </Link>
      </aside>

      {/* MAIN */}
      <div className="vertikal-main">

        {/* TOPBAR */}
        <div className="vk-topbar">
        <input
  className="vk-search"
  
  placeholder="Søg via ÆN-ID eller navn..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

        </div>

        {/* CONTENT */}
        <div className="vertikal-page">
        <Outlet context={{ search }} />
        </div>
      </div>
    </div>
  );
}