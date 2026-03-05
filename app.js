const express = require("express");
const authRoutes = require("./routes/auth");

const app = express();

app.use("/api/v1/auth", authRoutes);

app.listen(8080, () => {
  console.log("Listening on port 8080");
});
