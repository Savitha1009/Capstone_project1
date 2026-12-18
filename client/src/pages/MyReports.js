
import React, { useState } from "react";
import {
    getMyReports,
    updateReport,
    deleteReport
} from "../services/api";

import ReportCard from "../components/ReportCard";

function MyReports() {
    const [email, setEmail] = useState("");
    const [reports, setReports] = useState([]);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            setError("Please enter your email.");
            return;
        }

        try {
            setError("");

            const data = await getMyReports(email.trim());

            setReports(data);
            setSearched(true);

        } catch (err) {
            setError("Unable to load reports.");
            setReports([]);
        }
    };

    const handleEdit = async (id, updatedData) => {
        try {
            await updateReport(id, updatedData);

            const updatedReports = await getMyReports(email);
            setReports(updatedReports);

        } catch (err) {
            setError("Unable to update report.");
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this report?"
        );

        if (!confirmDelete) return;

        try {
            await deleteReport(id);

            const updatedReports = await getMyReports(email);
            setReports(updatedReports);

        } catch (err) {
            setError("Unable to delete report.");
        }
    };

    return (
        <div className="page-container">

            <h2 className="page-title">My Reports</h2>

            <form
                className="search-container"
                onSubmit={handleSearch}
            >
                <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit">
                    Search
                </button>
            </form>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {searched && reports.length === 0 && (
                <p className="empty-message">
                    No reports found for this email.
                </p>
            )}

            {reports.length > 0 && (
                <div className="reports-container">
                    {reports.map((report) => (
                        <ReportCard
                            key={report._id}
                            report={report}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

        </div>
    );
}

export default MyReports;
