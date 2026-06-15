const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
});

// Analytics Schema
const analyticsSchema = new mongoose.Schema({
    endpoint: {
        type: String,
        required: true
    },
    method: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

// Analytics Model
const Analytics = mongoose.model("Analytics", analyticsSchema);

app.get("/", (req, res) => {
    console.log("Root route hit");
    res.send("Analytics Service Running");
});

// Home Route
app.get("/", (req, res) => {
    res.send("Analytics Service Running");
});

// Create Analytics Record
app.post("/analytics", async (req, res) => {
    try {
        const analytics = await Analytics.create(req.body);
        res.status(201).json({
            message: "Analytics record created",
            data: analytics
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Analytics Records
app.get("/analytics", async (req, res) => {
    try {
        const analytics = await Analytics.find();
        res.status(200).json(analytics);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get Analytics Record By ID
app.get("/analytics/:id", async (req, res) => {
    try {
        const analytics = await Analytics.findById(req.params.id);

        if (!analytics) {
            return res.status(404).json({
                message: "Record not found"
            });
        }

        res.status(200).json(analytics);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Analytics Record
app.delete("/analytics/:id", async (req, res) => {
    try {
        const analytics = await Analytics.findByIdAndDelete(req.params.id);

        if (!analytics) {
            return res.status(404).json({
                message: "Record not found"
            });
        }

        res.status(200).json({
            message: "Record deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});