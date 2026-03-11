const express = require("express");
const router = express.Router();

const {
  register,
  activation,
  login,
} = require("../controllers/auth.controller");
const { showProfile, uploadPhoto } = require("../controllers/user.controller");
const showCourses = require("../controllers/product.controller");

const { validateRegister, validateLogin } = require("../middlewares/validator");
const verifyToken = require("../middlewares/auth");
const upload = require("../middlewares/upload");

router.post("/register", validateRegister, register);
router.get("/verify-email", activation);
router.post("/login", validateLogin, login);

router.get("/profile", verifyToken, showProfile); //middleware by token
router.patch("/upload", verifyToken, upload, uploadPhoto); //middleware by token

router.get("/courses", showCourses); //public, nggak perlu akses pake token, nanti datanya buat dummy di seeds
router.get("/courses/:topic", showCourses); 

module.exports = router;
