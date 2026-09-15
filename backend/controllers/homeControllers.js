const risk = require("../module/risk_calculate");

const HomeControllers = async (req, res) => {
  try {
    const { lat, lon } = req.query;

        console.log("QUERY:", req.query);
    console.log("LAT:", req.query.lat);
    console.log("LON:", req.query.lon);
    // Check location
    if (!lat || !lon) {
      return res.status(400).json({
        status: false,
        message: "Latitude and longitude are required"
      });
    }

    // Convert string → number
    const latitude = Number(lat);
    const longitude = Number(lon);

    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      return res.status(400).json({
        status: false,
        message: "Invalid latitude or longitude"
      });
    }

    // Calculate risk
    const riskdata = await risk.risk_calculate(
      latitude,
      longitude
    );

    console.log("Risk data length:", riskdata[0]);

    return res.json({
      status: true,
      riskdata
    });

  } catch (error) {
    console.error("Home Controller Error:", error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong"
    });
  }
};

module.exports = HomeControllers;