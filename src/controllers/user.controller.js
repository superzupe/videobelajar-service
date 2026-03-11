const { User: UserModel } = require("../models");

const showProfile = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const user = await UserModel.findByPk(userId);

    if (!user) {
      return res.status(404).json({ message: "Akun tidak ditemukan" });
    }

    const payload = {
      id: user.id,
      photo: user.photo,
      fullname: user.fullname,
      username: user.username,
      email: user.email,
      status: user.status,
    };

    return res.status(200).json(payload);
  } catch (err) {
    next(err);
  }
};

const uploadPhoto = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const user = await UserModel.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "Akun tidak ditemukan" });
    }

    const file = req.file;
    if (!file) {
      return res.status(400).json({
        message: "File tidak ditemukan",
      });
    }
    console.log(file);

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;
    await user.update({ photo: imageUrl });

    return res.status(201).json({
      message: "Upload foto berhasil.",
      data: {
        filename: file.filename,
        mimetype: file.mimetype,
        size: file.size,
        url: imageUrl,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { showProfile, uploadPhoto };
