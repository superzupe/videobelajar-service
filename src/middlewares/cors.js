const baseCors = require("cors");

const whiteListOrigins = ["http://localhost:5172", "https://videobelajar.vercel.app"];

const cors = baseCors({
  origin: (origin, callback) => {
    if (!origin || whiteListOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"), false);
    }
  },
  credentials: true, 
});

module.exports = cors ;
