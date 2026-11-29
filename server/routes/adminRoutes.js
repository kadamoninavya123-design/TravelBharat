
const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

// ADMIN LOGIN
router.post("/login", (req, res) => {
  try {
    const { email, password } = req.body;

    // Check empty fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    // Check environment variables
    if (
      !process.env.ADMIN_EMAIL ||
      !process.env.ADMIN_PASSWORD ||
      !process.env.JWT_SECRET
    ) {
      return res.status(500).json({
        success: false,
        message: "Admin credentials are not configured"
      });
    }

    // Verify credentials
    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        role: "admin",
        email: email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "2h"
      }
    );

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      token: token
    });

  } catch (error) {
    console.error("Admin Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed"
    });
  }
});

module.exports = router;
