
import React, { useEffect, useState } from "react";

import {
    getAdminReports,
    getAdminStats,
    updateReportStatus,
    deleteAdminReport
} from "../services/api";

function AdminDashboard() {
    const [reports, setReports] = useState([]);

    const [stats, setStats] = useState({
        total: 0,
        reported: 0,
        inProgress: 0,
        collected: 0
    });

    const [filter, setFilter] = useState("");

    const loadReports = async () => {
        try {
            const data = await getAdminReports(filter);
            const statistics = await getAdminStats();

            setReports(data);
            setStats(statistics);

        } catch (error) {
            console.log("Error loading reports:", error);
        }
    };

    useEffect(() => {
        loadReports();
    }, [filter]);

    const handleStatusChange = async (id, status) => {
        try {
            await updateReportStatus(id, status);
            await loadReports();
            alert("Status updated successfully!");
        } catch (error) {
            alert(error.message);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this report?"
        );

        if (!confirmDelete) return;

        try {
            await deleteAdminReport(id);
            await loadReports();
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="page-container">

            <h2 className="page-title">Admin Dashboard</h2>

            <div className="stats-container">
                <div className="stat-card">
                    <h3>{stats.total}</h3>
                    <p>Total Reports</p>
                </div>

                <div className="stat-card">
                    <h3>{stats.reported}</h3>
                    <p>Reported</p>
                </div>

                <div className="stat-card">
                    <h3>{stats.inProgress}</h3>
                    <p>In Progress</p>
                </div>

                <div className="stat-card">
                    <h3>{stats.collected}</h3>
                    <p>Collected</p>
                </div>
            </div>

            <div className="filter-container">
                <label>Filter by Status:</label>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="">All Reports</option>
                    <option value="Reported">Reported</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Collected">Collected</option>
                </select>
            </div>

            {reports.length === 0 ? (
                <p className="empty-message">
                    No reports available.
                </p>
            ) : (
                <div className="reports-container">

                    {reports.map((report) => (
                        <div key={report._id} className="report-card">

                            <h3>{report.area}</h3>

                            <p>
                                <strong>Email:</strong> {report.reportedBy}
                            </p>

                            <p>
                                <strong>Landmark:</strong> {report.landmark}
                            </p>

                            <p>
                                <strong>Description:</strong> {report.description}
                            </p>

                            <p>
                                <strong>Waste Type:</strong> {report.wasteType}
                            </p>

                            <p>
                                <strong>Date:</strong>{" "}
                                {new Date(report.date).toLocaleDateString()}
                            </p>

                            <p>
                                <strong>Current Status:</strong> {report.status}
                            </p>

                            <div className="form-group">
                                <label>Update Status</label>

                                <select
                                    value={report.status}
                                    onChange={(e) =>
                                        handleStatusChange(
                                            report._id,
                                            e.target.value
                                        )
                                    }
                                >
                                    <option value="Reported">Reported</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Collected">Collected</option>
                                </select>
                            </div>

                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(report._id)}
                            >
                                Delete Report
                            </button>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default AdminDashboard;
