const mongoose = require("mongoose");

const AnalyticsSchema = new mongoose.Schema({
    endpoint: String,
    method: String,
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Analytics", AnalyticsSchema);