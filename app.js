const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// serving static files
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(cors());

app.use(express.json());
app.use(cookieParser());

app.use(/.*/, (req, res) => {
  res.status(404).json({
    message: "Can't find this request on server.",
  });
});

module.exports = app;
