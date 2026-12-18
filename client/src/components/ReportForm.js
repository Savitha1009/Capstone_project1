
import React from "react";

function ReportForm({ form, setForm, onSubmit, buttonText }) {

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    return (
        <form className="report-form" onSubmit={onSubmit}>

            <h2>Garbage Report Details</h2>

            <label>Reporter Email</label>
            <input
                type="email"
                name="reportedBy"
                placeholder="Enter your email"
                value={form.reportedBy}
                onChange={handleChange}
                required
            />

            <label>Area</label>
            <input
                type="text"
                name="area"
                placeholder="Enter area"
                value={form.area}
                onChange={handleChange}
                required
            />

            <label>Landmark</label>
            <input
                type="text"
                name="landmark"
                placeholder="Enter landmark"
                value={form.landmark}
                onChange={handleChange}
                required
            />

            <label>Description</label>
            <textarea
                name="description"
                placeholder="Describe the garbage issue"
                value={form.description}
                onChange={handleChange}
                minLength="10"
                required
            />

            <label>Waste Type</label>
            <select
                name="wasteType"
                value={form.wasteType}
                onChange={handleChange}
                required
            >
                <option value="">Select Waste Type</option>
                <option value="Household">Household</option>
                <option value="Plastic">Plastic</option>
                <option value="Construction">Construction</option>
                <option value="Other">Other</option>
            </select>

            <button type="submit" className="primary-btn">
                {buttonText || "Submit Report"}
            </button>

        </form>
    );
}

export default ReportForm;
