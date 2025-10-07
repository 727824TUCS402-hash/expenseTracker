import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  return (
    <nav>
      <Link className={location.pathname === "/" ? "active" : ""} to="/">Home</Link>
      <Link className={location.pathname === "/expenses" ? "active" : ""} to="/expenses">Expenses</Link>
      <Link className={location.pathname === "/summary" ? "active" : ""} to="/summary">Summary</Link>
    </nav>
  );
}

export default Navbar;
