const express = require("express")
const Router = express.Router()

const HomeControllers = require("../controllers/homeControllers")
// const createFeedback = require("../controllers/feedbackController")
// const {report} = require("../controllers/report")
// const {profile_update} = require("../controllers/profile_update")
// const {fasalType} = require("../controllers/fasalType")
// const profile = require("../controllers/homeControllers")


Router.get("/gehu/pestapi/:id", HomeControllers);



// Farmer submit feedback
// Router.post("/api/feedback", createFeedback);
// Router.post("/api/report", report);
// Router.post("/api/profile_update", profile_update);
// Router.post("/api/fasalType", fasalType);


// Router.get("/home/:id", HomeControllerspost)

module.exports =  Router

