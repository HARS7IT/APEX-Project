const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const validator = require("validator");
const { users } = require("../data/store");

// ── Helpers ───────────────────────────────────────────
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || "fallback_secret", {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const sanitizeUser = (user) => {
  const { password, ...safe } = user;
  return safe;
};

// ── Register ──────────────────────────────────────────
const register = async (req, res) => {
  try {
    const { name, email, password, plan = "core" } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Name, email, and password are required." });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email address." });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters." });
    }

    // Check if email exists
    if (users.find((u) => u.email === email.toLowerCase())) {
      return res.status(409).json({ success: false, message: "Email already registered." });
    }

    // Hash password & save
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = {
      id: uuidv4(),
      name: validator.escape(name.trim()),
      email: email.toLowerCase(),
      password: hashedPassword,
      plan,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);

    const token = signToken(newUser.id);

    res.status(201).json({
      success: true,
      message: "Account created successfully.",
      token,
      user: sanitizeUser(newUser),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Registration failed." });
  }
};

// ── Login ─────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required." });
    }

    const user = users.find((u) => u.email === email.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }

    const token = signToken(user.id);

    res.json({
      success: true,
      message: "Login successful.",
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Login failed." });
  }
};

// ── Get Current User ──────────────────────────────────
const getMe = (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
};

// ── Update Profile ────────────────────────────────────
const updateProfile = async (req, res) => {
  try {
    const { name, password } = req.body;
    const userIndex = users.findIndex((u) => u.id === req.user.id);

    if (name) users[userIndex].name = validator.escape(name.trim());
    if (password) {
      if (password.length < 8) {
        return res.status(400).json({ success: false, message: "Password must be at least 8 characters." });
      }
      users[userIndex].password = await bcrypt.hash(password, 12);
    }

    res.json({
      success: true,
      message: "Profile updated.",
      user: sanitizeUser(users[userIndex]),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Update failed." });
  }
};

module.exports = { register, login, getMe, updateProfile };
