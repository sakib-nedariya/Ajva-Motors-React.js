const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();
const PORT = process.env.PORT;
const URL = process.env.URL;


const db = require("./src/connection/db");
const Routes = require("./src/routes/index");

const app = express();
app.use(cors());
app.use(bodyParser.json());


app.use("/api", Routes);

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL Database");
    app.listen(PORT, () => {
      console.log(`Server is running on : ${URL}`);
    });
  }
});