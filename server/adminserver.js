
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/waste_management")
    .then(() => console.log("Admin MongoDB Connected"))
    .catch((err) => console.log("MongoDB Error:", err));

// Report Schema
const reportSchema = new mongoose.Schema({
    area: {
        type: String,
        required: true
    },
    landmark: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        minlength: 10
    },
    wasteType: {
        type: String,
        enum: ["Household", "Construction", "Plastic", "Other"],
        required: true
    },
    status: {
        type: String,
        enum: ["Reported", "In Progress", "Collected"],
        default: "Reported"
    },
    reportedBy: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

const Report = mongoose.model(
    "WasteReport",
    reportSchema,
    "wastereports"
);

// Get All Reports
app.get("/admin/reports", async (req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        const reports = await Report.find(filter).sort({
            date: -1
        });

        res.json(reports);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// Get Statistics
app.get("/admin/stats", async (req, res) => {
    try {
        const total = await Report.countDocuments();

        const reported = await Report.countDocuments({
            status: "Reported"
        });

        const inProgress = await Report.countDocuments({
            status: "In Progress"
        });

        const collected = await Report.countDocuments({
            status: "Collected"
        });

        res.json({
            total,
            reported,
            inProgress,
            collected
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// Admin Update Status
app.patch("/admin/reports/:id", async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Reported",
            "In Progress",
            "Collected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const report = await Report.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.json({
            message: "Status updated successfully",
            report
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// Admin Delete Report
app.delete("/admin/reports/:id", async (req, res) => {
    try {
        const report = await Report.findByIdAndDelete(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.json({
            message: "Report deleted successfully"
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// Home Route
app.get("/admin", (req, res) => {
    res.send("Admin Server is Running Successfully");
});

// Start Server
app.listen(5003, () => {
    console.log("Admin Server running on port 5003");
});
