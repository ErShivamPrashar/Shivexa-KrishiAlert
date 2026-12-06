const express = require("express");
const app = express();
const Db = require("./DB/db");

require("dotenv").config();

const Home = require("./Routers/home");
const login = require("./Routers/loginrouter");
const register = require("./Routers/registerrouters");

Db();

app.use(express.json());

app.use(login);
app.use(register);
app.use(Home);

app.listen(5000, "0.0.0.0", () => {
  console.log("App running on port 5000");
});