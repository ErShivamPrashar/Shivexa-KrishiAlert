const mongoose = require("mongoose");

const RiskItemSchema = new mongoose.Schema({
  id: String,
  name_hi: String,
  name_scientific: String,
  riskLevel: String,
  riskScore: Number,
  confidence: Number,
  symptoms: [String],
  solution: [String],
  action: [String],
  monitoring: [String],
  voiceMessage: String,
  temp: Number,
  humidity: Number,
  cropStage: Number,
  wind: Number,
  rainfall_72_hrs: Number
}, { _id: false });

const RiskDataSchema = new mongoose.Schema({
  riskdata: {
    type: {RiskItemSchema},
    default: []
  }
}, { timestamps: true });

module.exports = mongoose.model("Riskdatacal", RiskDataSchema);