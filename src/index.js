const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const express = require("express");
const Router = require("./routes/route");
const cors = require("./middlewares/cors");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors);

app.use("/uploads", express.static("./uploads"));
app.use("/api", Router);

app.use((err, req, res, next) => {
  console.error(err.stack);
  return res.status(500).json({
    message: "Terjadi kesalahan server",
  });
});

app.listen(process.env.SERVER_PORT, () => {
  console.log("Server running...");
});
