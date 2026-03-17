// In-memory store — replace with MongoDB/PostgreSQL in production
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");

// ── Users ─────────────────────────────────────────────
const users = [
  {
    id: uuidv4(),
    name: "Demo User",
    email: "demo@apex.io",
    password: bcrypt.hashSync("Demo@1234", 10),
    plan: "pro",
    createdAt: new Date().toISOString(),
  },
];

// ── Newsletter Subscribers ────────────────────────────
const subscribers = [];

// ── Contact Messages ──────────────────────────────────
const contactMessages = [];

// ── Waitlist ──────────────────────────────────────────
const waitlist = [];

module.exports = { users, subscribers, contactMessages, waitlist };
