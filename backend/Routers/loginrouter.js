const express = require("express")
const Router = express.Router()
const {PostloginControllers,getloginControllers} = require("../controllers/logincontroller")



Router.post("/login", PostloginControllers)



module.exports = Router