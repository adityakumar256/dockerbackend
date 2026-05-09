const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// Signup
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({ message: "User already exists" });
    }

    // hash password
    const newPassword = await bcrypt.hash(password, 12);

    // create user
    const newUser = new User({
      name,
      email,
      password: newPassword
    });

    await newUser.save();

    // create token
    const token = jwt.sign(
      { email: newUser.email, id: newUser._id },
      "secretkey",
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Signup successful",
      token
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.json({
        message: "User not found"
      });
    }

    // compare password
    const isMatch = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isMatch) {
      return res.json({
        message: "Invalid credentials"
      });
    }

    // token generate
    const token = jwt.sign(
      { email: existingUser.email, id: existingUser._id },
      "secretkey",
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Login successful",
      token
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { signup, login };