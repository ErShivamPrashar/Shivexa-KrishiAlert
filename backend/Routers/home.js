const express = require("express")
const Router = express.Router()

const HomeControllers = require("../controllers/homeControllers")



Router.get("/dhan/pestapi", HomeControllers)
// Router.get("/home/:id", HomeControllerspost)

module.exports =  Router

