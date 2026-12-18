
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Users from "./pages/Users";
import ReportGarbage from "./pages/ReportGarbage";
import MyReports from "./pages/MyReports";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>

                {/* First page is Users */}
                <Route
                    path="/"
                    element={<Navigate to="/users" replace />}
                />

                <Route
                    path="/users"
                    element={<Users />}
                />

                <Route
                    path="/report"
                    element={<ReportGarbage />}
                />

                <Route
                    path="/my-reports"
                    element={<MyReports />}
                />

                <Route
                    path="/admin"
                    element={<AdminDashboard />}
                />

                {/* Default page */}
                <Route
                    path="*"
                    element={<Navigate to="/users" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
