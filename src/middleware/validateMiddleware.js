const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Name, email and password are required"
    });
  }

  if (name.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: "Name must be at least 3 characters"
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters"
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required"
    });
  }

  next();
};

const validateChallenge = (req, res, next) => {
  const { title, description, category, target, startDate, endDate } = req.body;

  if (!title || !description || !category || !target || !startDate || !endDate) {
    return res.status(400).json({
      success: false,
      message: "Title, description, category, target, start date and end date are required"
    });
  }

  if (title.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: "Title must be at least 3 characters"
    });
  }

  if (description.trim().length < 10) {
    return res.status(400).json({
      success: false,
      message: "Description must be at least 10 characters"
    });
  }

  if (Number(target) < 1) {
    return res.status(400).json({
      success: false,
      message: "Target must be at least 1"
    });
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateChallenge
};
