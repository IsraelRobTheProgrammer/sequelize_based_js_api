const errorhandler = (err, req, res, next) => {
  const { name, message, statusCode } = err;

  if (name === "TypeError" || name === "CastError") {
    err.message = "404 (Product Not Found)";
    res.status(404).json({
      success: "false",
      message: "Product not found",
    });
  } else if (statusCode === 404)
    res.status(statusCode).json({
      success: "false",
      message: message,
    });
  else if (statusCode === 400)
    res.status(statusCode).json({
      success: "false",
      message: message,
    });
  else {
    console.log("Error reached");
    console.log(name);
    console.log(message);
    res.status(500).json({
      success: "false",
      message: "Internal server error",
    });
  }
};

module.exports = errorhandler;
