
import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
    const location = useLocation();

    return (
        <nav className="navbar">

            <Link to="/users" className="brand">
                Smart Waste Management
            </Link>

            <div className="nav-links">

                <Link
                    to="/users"
                    className={location.pathname === "/users" ? "active" : ""}
                >
                    Login
                </Link>

                <Link
                    to="/report"
                    className={location.pathname === "/report" ? "active" : ""}
                >
                    Report Garbage
                </Link>

                <Link
                    to="/my-reports"
                    className={location.pathname === "/my-reports" ? "active" : ""}
                >
                    My Reports
                </Link>

                <Link
                    to="/admin"
                    className={location.pathname === "/admin" ? "active" : ""}
                >
                    Admin Dashboard
                </Link>

            </div>
        </nav>
    );
}

export default Navbar;
