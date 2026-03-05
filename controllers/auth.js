const signup = (req, res, next) => {
  res.json({
    success: "true",
    message: "Signup working",
  });
};

const signin = (req, res, next) => {
  res.json({
    success: "true",
    message: "Signin working",
  });
};
module.exports = { signup, signin };
