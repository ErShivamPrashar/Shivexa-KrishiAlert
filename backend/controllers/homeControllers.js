
const User = require("../models/user_model");
const Report = require("../models/report");
const Riskdatacal = require("../models/riskmodel");
const generateSummary = require("../module/sumarize");

const HomeControllers = async (req, res) => {
  try {
    const userId = req.params.id;
console.log("hii");

    // Get user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found"
      });
    }

    // Get reports
    const reports = await Report.find();

    // Get latest risk document
    const riskDocument = await Riskdatacal
      .findOne()
      .sort({ createdAt: -1 })
      .lean();

    // Get first pest
   const allPests = riskDocument?.riskdata || [];

    // Generate summary
  // const summary = allPests.length
  // ? await generateSummary(allPests[0])
  // : null;
    // Send response
    return res.status(200).json({
      status: true,
      message: "Home data fetched successfully",
      riskdata: allPests,
      user,
      report: reports,
      report_length: reports.length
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
