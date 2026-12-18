
const REPORT_API = "http://localhost:5002";
const ADMIN_API = "http://localhost:5003";

// Get all reports
export const getAllReports = async () => {
    const response = await fetch(`${REPORT_API}/reports`);

    if (!response.ok) {
        throw new Error("Failed to fetch reports");
    }

    return await response.json();
};

// Create report
export const createReport = async (reportData) => {
    const newReport = {
        ...reportData,
        status: "Reported"
    };

    const response = await fetch(`${REPORT_API}/reports`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newReport)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to create report");
    }

    return data;
};

// Get My Reports
export const getMyReports = async (email) => {
    const reports = await getAllReports();

    return reports.filter((report) =>
        report.reportedBy?.trim().toLowerCase() ===
        email.trim().toLowerCase()
    );
};

// Update report
export const updateReport = async (id, updatedData) => {
    const response = await fetch(`${REPORT_API}/reports/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update report");
    }

    return data;
};

// Delete report
export const deleteReport = async (id) => {
    const response = await fetch(`${REPORT_API}/reports/${id}`, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to delete report");
    }

    return data;
};

// Admin Get Reports
export const getAdminReports = async (status = "") => {
    const url = status
        ? `${ADMIN_API}/admin/reports?status=${encodeURIComponent(status)}`
        : `${ADMIN_API}/admin/reports`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch admin reports");
    }

    return await response.json();
};

// Admin Update Status
export const updateReportStatus = async (id, status) => {
    const response = await fetch(`${ADMIN_API}/admin/reports/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update status");
    }

    return data;
};

// Admin Delete Report
export const deleteAdminReport = async (id) => {
    const response = await fetch(`${ADMIN_API}/admin/reports/${id}`, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to delete report");
    }

    return data;
};

// Admin Statistics
export const getAdminStats = async () => {
    const response = await fetch(`${ADMIN_API}/admin/stats`);

    if (!response.ok) {
        throw new Error("Failed to fetch statistics");
    }

    return await response.json();
};
