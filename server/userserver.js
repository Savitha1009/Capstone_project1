
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/waste_management")
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch((err) => console.log("MongoDB Error:", err));

// User Schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    role: {
        type: String,
        enum: ["User", "Admin"],
        default: "User"
    }
});

// User Model - Explicit users collection
const User = mongoose.model("User", userSchema, "users");

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to EcoTrack User Server");
});

// Check Server
app.get("/user", (req, res) => {
    res.send("User Server is Running Successfully");
});

// Add User
app.post("/users", async (req, res) => {
    try {
        const { name, email, role } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const newUser = new User({
            name,
            email,
            role: role || "User"
        });

        await newUser.save();

        res.status(201).json({
            message: "User added successfully",
            user: newUser
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// Get All Users
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// Get User By ID
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// Update User
app.put("/users/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// Delete User
app.delete("/users/:id", async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully"
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// Start Server
app.listen(5001, () => {
    console.log("User Server running on port 5001");
});
