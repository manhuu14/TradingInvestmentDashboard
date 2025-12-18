const User = require("../Models/UserModel");
require("dotenv").config();
const jwt = require("jsonwebtoken");

// Verify user token
module.exports.userVerification = async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.json({ status: false });
  }

  jwt.verify(token, process.env.TOKEN_KEY, async (err, data) => {
    if (err) {
      return res.json({ status: false });
    }

    try {
      const user = await User.findById(data.id);
      if (user) {
        return res.json({
          status: true,
          user: user.username,
          userId: user._id,
          email: user.email,
        });
      } else {
        return res.json({ status: false });
      }
    } catch (error) {
      return res.json({ status: false });
    }
  });
};

// Protect routes middleware
module.exports.requireAuth = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required",
      success: false,
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
        success: false,
      });
    }

    req.user = user; // Attach user to request
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
      success: false,
    });
  }
};