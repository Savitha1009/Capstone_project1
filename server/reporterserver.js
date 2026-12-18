
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/waste_management")
    .then(() => {
        console.log("Reporter MongoDB Connected Successfully");

        app.listen(5002, () => {
            console.log("Reporter Server running on port 5002");
        });
    })
    .catch((err) => {
        console.log("MongoDB Connection Failed:", err);
    });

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

// Create Report
app.post("/reports", async (req, res) => {
    try {
        console.log("Received Report:", req.body);

        const {
            area,
            landmark,
            description,
            wasteType,
            reportedBy
        } = req.body;

        const report = new Report({
            area,
            landmark,
            description,
            wasteType,
            reportedBy,
            status: "Reported"
        });

        const savedReport = await report.save();

        console.log("Report Saved Successfully:", savedReport);

        res.status(201).json({
            message: "Report created successfully",
            report: savedReport
        });

    } catch (err) {
        console.log("Report Save Error:", err);

        res.status(400).json({
            message: err.message
        });
    }
});

// Get All Reports
app.get("/reports", async (req, res) => {
    try {
        const reports = await Report.find().sort({
            date: -1
        });

        res.json(reports);

    } catch (err) {
        console.log("Fetch Error:", err);

        res.status(500).json({
            message: err.message
        });
    }
});

// Get My Reports
app.get("/reports/my/:userId", async (req, res) => {
    try {
        const reports = await Report.find({
            reportedBy: req.params.userId
        });

        res.json(reports);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// Edit Report
app.put("/reports/:id", async (req, res) => {
    try {
        const {
            area,
            landmark,
            description,
            wasteType,
            userId
        } = req.body;

        const report = await Report.findOneAndUpdate(
            {
                _id: req.params.id,
                reportedBy: userId,
                status: "Reported"
            },
            {
                area,
                landmark,
                description,
                wasteType
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!report) {
            return res.status(404).json({
                message: "Report not found or cannot be edited"
            });
        }

        res.json({
            message: "Report updated successfully",
            report
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// Delete Report
app.delete("/reports/:id", async (req, res) => {
    try {
        const report = await Report.findOneAndDelete({
            _id: req.params.id,
            reportedBy: req.body.userId,
            status: "Reported"
        });

        if (!report) {
            return res.status(404).json({
                message: "Report not found or cannot be deleted"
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
app.get("/reporter", (req, res) => {
    res.send("Reporter Server is Running Successfully");
});
