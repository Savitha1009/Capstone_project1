
import React, { useState } from "react";
import { createReport } from "../services/api";

function ReportGarbage() {
    const [formData, setFormData] = useState({
        reportedBy: "",
        area: "",
        landmark: "",
        description: "",
        wasteType: "Household"
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (formData.description.trim().length < 10) {
            setError("Description must contain at least 10 characters");
            return;
        }

        try {
            setLoading(true);

            const reportData = {
                ...formData,
                reportedBy: formData.reportedBy.trim().toLowerCase(),
                area: formData.area.trim(),
                landmark: formData.landmark.trim(),
                description: formData.description.trim()
            };

            await createReport(reportData);

            setMessage("Garbage report submitted successfully!");

            setFormData({
                reportedBy: "",
                area: "",
                landmark: "",
                description: "",
                wasteType: "Household"
            });

        } catch (err) {
            setError(err.message || "Failed to submit report");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="form-container">

                <h2>Report Garbage</h2>
                <p>Submit details about garbage in your area.</p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="reportedBy"
                            value={formData.reportedBy}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Area</label>
                        <input
                            type="text"
                            name="area"
                            value={formData.area}
                            onChange={handleChange}
                            placeholder="Enter area"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Landmark</label>
                        <input
                            type="text"
                            name="landmark"
                            value={formData.landmark}
                            onChange={handleChange}
                            placeholder="Enter nearby landmark"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the garbage problem"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Waste Type</label>
                        <select
                            name="wasteType"
                            value={formData.wasteType}
                            onChange={handleChange}
                            required
                        >
                            <option value="Household">Household</option>
                            <option value="Construction">Construction</option>
                            <option value="Plastic">Plastic</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Status</label>
                        <input
                            type="text"
                            value="Reported"
                            readOnly
                        />
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Submitting..." : "Submit Report"}
                    </button>

                </form>

                {message && (
                    <p className="success-message">{message}</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

            </div>
        </div>
    );
}

export default ReportGarbage;
