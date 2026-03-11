const jwt = require("jsonwebtoken");

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"] || "";

    if (authHeader.split(" ").length !== 2) {
      return res.status(401).json({
        message: "Token tidak valid.",
      });
    }

    const token = authHeader.split(" ")[1];
    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (!user) {
      return res.status(401).json({
        message: "Token tidak valid.",
      });
    }

    req.user = user;

    next();
  } catch (err) {
     if (err.name === "TokenExpiredError") {
        return res.status(401).json({
          message: "Token tidak valid.",
        });
     }
    next(err);
  }
};

module.exports = verifyToken;
