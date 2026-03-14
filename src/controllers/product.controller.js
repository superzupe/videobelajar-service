//NON AKTIF, KARENA BELUM ADA MODEL COURSE

// const { Product: ProductModel } = require("../models");
// const { Op } = require("sequelize");

// const showCourses = async (req, res, next) => {
//   try {
//     const { topic } = req.params;
//     const { search, sortBy, order } = req.query;

//     const where = {};
//     if (topic) where.category = topic;

//     if (search) {
//       const keywords = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
//       where[Op.or] = keywords.flatMap((word) => [
//         { title: { [Op.like]: `%${word}%` } },
//         { description: { [Op.like]: `%${word}%` } },
//       ]);
//     }

//     const result = await ProductModel.findAll({
//       where,
//       order: [[sortBy || "created_at", order|| "ASC"  ]],
//     });

//     if (result.length === 0) {
//       return res.status(404).json({
//         message: "Course tidak ditemukan.",
//       });
//     }

//     return res
//       .status(200)
//       .json({ message: "Ini course yang kamu inginkan", data: result });
//   } catch (err) {
//     next(err);
//   }
// };

// module.exports = showCourses;
