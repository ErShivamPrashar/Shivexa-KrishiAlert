const mongoose = require("mongoose");

const ReportSchema= new mongoose.Schema({
  userId: String,
  location: String,
  fasalType: String,
  alertType: String,
  selectProblem: String,
  problemDesc: String,

}, {
  timestamps: true
});

module.exports = mongoose.model("Report", ReportSchema);