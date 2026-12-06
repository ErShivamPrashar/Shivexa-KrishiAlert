const risk = require("../module/risk_calculate");
const User = require("../models/user_model");
const generateSummary = require("../module/sumarize");
const report = require("../models/report");
const Report = require("../models/report");
// const risk = require("../utils/risk"); // apne risk module ka actual path dena

const HomeControllers = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    const userId = req.params.id;

    // console.log("USER ID:", userId);
    // console.log("LAT:", lat);
    // console.log("LON:", lon);

    // 1. Validate location
    if (!lat || !lon) {
      return res.status(400).json({
        status: false,
        message: "Latitude and longitude are required"
      });
    }

    const latitude = Number(lat);
    const longitude = Number(lon);

    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      return res.status(400).json({
        status: false,
        message: "Invalid latitude or longitude"
      });
    }

    // 2. Fetch user from MongoDB
    const user = await User.findById(userId);
    const report = await Report.find();

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found"
      });
    }

    // 3. Calculate risk using location
    const riskdata = await risk.risk_calculate(
      latitude,
      longitude
    );

    const summary = await generateSummary(riskdata[0]);
    console.log(summary);
    
    // 4. Send everything in one response
    return res.status(200).json({
      status: true,
      message: "Home data fetched successfully",
      riskdata,
      summary:summary,
      user,
      report,
      report_length:report.length
    });

  } catch (error) {
    console.error("Home Controller Error:", error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong",
      error: error.message
    });
  }
};

module.exports = HomeControllers;