
import React, { useState } from "react";
import StatusBadge from "./StatusBadge";

function ReportCard({ report, onEdit, onDelete }) {

    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        area: report.area || "",
        landmark: report.landmark || "",
        description: report.description || "",
        wasteType: report.wasteType || "Household"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSave = () => {

        if (
            !formData.area.trim() ||
            !formData.landmark.trim() ||
            formData.description.trim().length < 10
        ) {
            alert("Please enter valid details. Description needs at least 10 characters.");
            return;
        }

        onEdit(report._id, formData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData({
            area: report.area || "",
            landmark: report.landmark || "",
            description: report.description || "",
            wasteType: report.wasteType || "Household"
        });

        setIsEditing(false);
    };

    return (
        <div className="report-card">

            {isEditing ? (

                <>
                    <h3>Edit Report</h3>

                    <div className="form-group">
                        <label>Area</label>
                        <input
                            type="text"
                            name="area"
                            value={formData.area}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Landmark</label>
                        <input
                            type="text"
                            name="landmark"
                            value={formData.landmark}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Waste Type</label>
                        <select
                            name="wasteType"
                            value={formData.wasteType}
                            onChange={handleChange}
                        >
                            <option value="Household">Household</option>
                            <option value="Plastic">Plastic</option>
                            <option value="Construction">Construction</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="card-actions">
                        <button onClick={handleSave}>
                            Save Changes
                        </button>

                        <button
                            className="delete-btn"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    </div>
                </>

            ) : (

                <>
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
                        {report.date
                            ? new Date(report.date).toLocaleDateString()
                            : "N/A"}
                    </p>

                    <StatusBadge status={report.status} />

                    {report.status === "Reported" && (
                        <div className="card-actions">

                            <button onClick={() => setIsEditing(true)}>
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => onDelete(report._id)}
                            >
                                Delete
                            </button>

                        </div>
                    )}
                </>

            )}

        </div>
    );
}

export default ReportCard;
