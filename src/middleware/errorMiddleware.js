const errorMiddleware = (error, req, res, next) => {
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);

    return res.status(400).json({
      success: false,
      message: messages[0]
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format"
    });
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Server error"
  });
};

module.exports = errorMiddleware;
