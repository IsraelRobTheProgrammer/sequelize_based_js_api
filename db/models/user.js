"use strict";
const { Model } = require("sequelize");
const bcrypt = require("bcrypt");
const AppError = require("../../utils/AppError");
const jwt = require("jsonwebtoken");

module.exports = (sequelize, DataTypes) => {
  class user extends Model {
    createAccessToken() {
      return jwt.sign(
        { id: this.id, email: this.email },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "3h" }
      );
    }

    // createRefreshToken() {
    //   return jwt.sign(
    //     { id: this.id, email: this.email },
    //     process.env.REFRESH_TOKEN_SECRET,
    //     { expiresIn: "30d" }
    //   );
    // }

    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  user.init(
    {
      firstName: DataTypes.STRING,
      lastName: DataTypes.STRING,
      email: DataTypes.STRING,
      password: DataTypes.STRING,
      confirmPassword: {
        type: DataTypes.VIRTUAL,
        set(value) {
          console.log(value, "value set");

          if (value === this.password) {
            const hashPassword = bcrypt.hashSync(String(value), 10);
            console.log(hashPassword);

            this.setDataValue("password", hashPassword);
          } else {
            throw new AppError(
              "Password and confirm password must be the same",
              400
            );
          }
        },
      },
      userType: DataTypes.ENUM("admin", "seller", "buyer"),
      deletedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "user",
      freezeTableName: true,
      paranoid: true,
      defaultScope: { attributes: { exclude: ["password", "deletedAt"] } },
    }
  );

  return user;
};
