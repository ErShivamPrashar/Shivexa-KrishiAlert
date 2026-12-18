
const User = require("../models/user_model");

exports.PostloginControllers = async (req, res) => {
  try {
    let { phone, password } = req.body;

    // Check required fields
    if (!phone || !password) {
      return res.status(400).json({
        status: false,
        message: "Mobile number and password are required"
      });
    }

    // Clean input
    phone = String(phone).trim();
    password = String(password);

    // Validate mobile number
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return res.status(400).json({
        status: false,
        message: "Invalid mobile number"
      });
    }

    // Find user (supports old Number and new String phone records)
    const exist = await User.findOne({
      $or: [
        { phone: phone },
        { phone: Number(phone) }
      ]
    });

    // User not found
    if (!exist) {
      return res.status(404).json({
        status: false,
        message: "Farmer not registered"
      });
    }

    // Password comparison
    if (password !== String(exist.password)) {
      return res.status(401).json({
        status: false,
        message: "Invalid phone or password"
      });
    }

    // Login successful
    console.log("Login successful:", exist._id);

    return res.status(200).json({
      status: true,
      message: "Login Successful",
      id: exist._id,
      name: exist.name,
      phone: String(exist.phone)
    });

  } catch (error) {
    console.error("Login Controller Error:", error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong"
    });
  }
};
