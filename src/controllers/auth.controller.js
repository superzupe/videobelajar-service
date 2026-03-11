const { User: UserModel } = require("../models");
const sendEmail = require("../config/mailer");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const register = async (req, res, next) => {
  try {
    const { fullname, username, email, password } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);
    const activationToken = crypto.randomBytes(32).toString("hex");

    await UserModel.create({
      fullname,
      username,
      email,
      password: hashPassword,
      activation_token: activationToken,
    });

    const activationLink = `http://localhost:${process.env.SERVER_PORT}/api/verify-email?token=${activationToken}`;

    //email send pake nodemailer (mailtrap)
    await sendEmail({
      to: email,
      subject: "Aktivasi akun My Course",
      html: `<p>Hallo <b>${fullname}</b>,</p>
         <p>Klik <a href="${activationLink}">link ini</a> untuk aktivasi akunmu</p>`,
    });

    return res.status(201).json({
      message: "Register akun sukses, silahkan aktivasi melalui email.",
      data: { token: activationToken },
    });
  } catch (err) {
    //cek error db
    if (err.name === "SequelizeUniqueConstraintError") {
      return res
        .status(400)
        .json({ message: "Email atau username tidak valid." });
    }
    console.error(err);
    next(err);
  }
};

const activation = async (req, res, next) => {
  const { token } = req.query;

  if (!token) return res.status(400).json({ message: "Token tidak ditemukan" });

  try {
    const user = await UserModel.findOne({
      where: { activation_token: token },
    });

    if (!user) {
      return res.status(400).json({ message: "Token invalid." });
    }

    user.activation_token = null;
    user.status = "active";
    await user.save();

    return res
      .status(200)
      .json({ message: "Aktivasi berhasil, silahkan login." });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    //ada nggak usernya, lalu passwordnya cocok gak
    const user = await UserModel.findOne({ where: { email } });
    if (!user) {
      return res
        .status(401)
        .json({ message: "Email atau password tidak valid" });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res
        .status(401)
        .json({ message: "Email atau password tidak valid" });
    }

    //cek aktif
    const isActive = user.status === "active";
    if (!isActive) {
      return res.status(401).json({
        message: "Akun belum aktif, silahkan aktivasi terlebih dahulu",
      });
    }

    //kalo cocok semua buat token nya
    const payload = { userId: user.id, name: user.fullname, email: user.email };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    return res.status(200).json({ message: "Login berhasil", data: { token } });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, activation, login };
