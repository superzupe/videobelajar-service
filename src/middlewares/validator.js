const { User: UserModel } = require("../models");

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */
const validateRegister = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // 1. required
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "name, email, dan password harus terisi.",
      });
    }

    // 2. email format
    const emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailregex.test(email)) {
      return res.status(400).json({
        message: "Email tidak valid.",
      });
    }

    // 3. password rule
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password harus lebih dari 6 karakter.",
      });
    }

    // 4. unique check (cek error express)
    //DEBUG FRIENDLY: cek error sequelize unique constraint, kalau email sudah ada di db, dia bakal error, nah kita tangkep errornya disini, terus kasih response yang lebih informatif ke usernya
    try {
      const existUser = await UserModel.findOne({
        where: { email },
      });
      if (existUser) {
        return res.status(400).json({
          message: "Email sudah digunakan.",
        });
      }
    } catch (error) {
      console.log("DAPET ERRORNYA NIH:", error.message);
      next(error);
    }

    // 5. sanitize
    req.body.name = name.trim();
    req.body.email = email.toLowerCase().trim();
    req.body.password = password.trim();

    next();
  } catch (err) {
    next(err);
  }
};

const validateLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. required
    if (!email || !password) {
      return res.status(400).json({
        message: "email, dan password harus terisi.",
      });
    }

    // 2. email format
    const emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailregex.test(email)) {
      return res.status(400).json({
        message: "Email tidak valid.",
      });
    }

    // 3. sanitize
    req.body.email = email.toLowerCase().trim();
    req.body.password = password.trim();

    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { validateRegister, validateLogin };
