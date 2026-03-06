const express = require("express");
require("dotenv").config({ quiet: true });

// importing routes
const authRoutes = require("./routes/auth");

// importing middlewares
const errorhandler = require("./middlewares/errorhandler");
const notfound = require("./middlewares/pagenotfound");

// initializing constants
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json())

app.use("/api/v1/auth", authRoutes);
app.use(notfound);
app.use(errorhandler);

app.listen(PORT, () => {
  console.log("Listening on port 8080");
});


