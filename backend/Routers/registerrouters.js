const express = require("express");
const Router = express.Router();

const {
    PostregisterControllers,
    PostAlert,
    Postkisaninput,
    fasalType,
    report,
    feedback,
    getfasalType,
    postReport,
    Report,
    profile,
    history,
    postUpdate_profile,
    postfeedback
} = require("../controllers/registercontrollers");

Router.post("/register", PostregisterControllers);
Router.get("/profile/:id",profile);
Router.get("/history/:id",history);
Router.get("/report/:id",Report);
Router.post("/report/:id",postReport);
Router.post("/update_profile/:id",postUpdate_profile);
Router.post("/feedback/:id",postfeedback);


// Router.post("/alert", PostAlert);
// // Router.post("/kisanInput", Postkisaninput);

// Router.post("/fasalType", fasalType);
// Router.get("/fasalType", getfasalType);


module.exports = Router;