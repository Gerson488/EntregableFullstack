import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sidebar">
      <h2 className="logo">InventarioApp</h2>
      <div className="nav-links">
        <Link
          to="/"
          className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
        >
           Inventario
        </Link>
        <Link
          to="/pos"
          className={`nav-item ${location.pathname === "/pos" ? "active" : ""}`}
        >
          Punto de Venta
        </Link>
        <Link
          to="/history"
          className={`nav-item ${location.pathname === "/history" ? "active" : ""}`}
        >
           Historial
        </Link>
        <Link
          to="/alerts"
          className={`nav-item ${location.pathname === "/alerts" ? "active" : ""}`}
        >
           Alertas
        </Link>
        <Link
          to="/reports"
          className={`nav-item ${location.pathname === "/reports" ? "active" : ""}`}
        >
           Reportes
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
