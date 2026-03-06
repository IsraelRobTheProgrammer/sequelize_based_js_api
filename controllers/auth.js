const bcrypt = require("bcrypt");
const db = require("../db/models");
const AppError = require("../utils/AppError");

const signup = async (req, res, next) => {
  const body = req.body;
  console.log(body);

  if (!["seller", "buyer"].includes(body.userType)) {
    return next(new AppError("Invalid user type provided", 400));
  }
  try {
    const newUser = await db.user.create(req.body);
    const result = newUser.toJSON();
    console.log(result, "newUSER");

    result.accessToken = db.user.createAccessToken();

    if (!newUser) {
      return next(new AppError("Failed to create user, an error occured", 400));
    }

    res.status(201).json({
      success: "true",
      data: result,
      message: "User has been created successfully",
    });
  } catch (error) {
    console.log(error, "occured");

    return next(error);
  }
};

const signin = async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError("Missing required data", 400));
  }
  try {
    const foundUser = await db.user.findOne({
      where: { email },
      attributes: { include: ["password"] },
    });

    if (!foundUser || (await bcrypt.compare(password, foundUser.password))) {
      return next(new AppError("Invalid credentials", 401));
    }

    accessToken = foundUser.createAccessToken();

    const user = { ...foundUser.toJSON(), accessToken };
    delete user.password;

    res.status(200).json({
      success: "true",
      data: user,
      message: "User has been created successfully",
    });
  } catch (error) {
    console.log(error, "occured");

    return next(error);
  }
};

module.exports = { signup, signin };
