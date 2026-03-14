"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  User.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: { 
        type: DataTypes.ENUM("student", "tutor", "admin"),
        defaultValue: "student",
      },
      avatar: DataTypes.STRING,
      status: { 
        type: DataTypes.ENUM("pending", "active"),
        defaultValue: "pending",
      },
      activation_token: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      timestamps: true,
      underscored: true, //bisa buat foreign key juga
    },
  );
  return User;
};
