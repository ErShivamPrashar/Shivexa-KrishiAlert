const express = require("express")
const Router = express.Router()
const {PostregisterControllers,PostAlert,Postkisaninput,fasalType,report,feedback,getfasalType,getreport} = require("../controllers/registercontrollers")
// const rateLimit = require('express-rate-limit');

// const registerLimiter = rateLimit({
//   windowMs: 60 * 1000, // 1 minute
//   max: 3,              // 3 requests per minute
//   message: "Too many accounts created from this IP, try later"
// });


Router.post("/register", PostregisterControllers)

Router.post("/alert/:phone", PostAlert)
Router.post("/kisanInput/:phone", Postkisaninput)
Router.post("/fasalType/:phone", fasalType)
Router.get("/fasalType/:phone", getfasalType)

Router.post("/report/:phone", report)
Router.get("/report/:phone", getreport)

Router.post("/feedback/:phone", feedback)

module.exports = Router