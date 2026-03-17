const { v4: uuidv4 } = require("uuid");
const validator = require("validator");
const { subscribers } = require("../data/store");

// POST /api/newsletter/subscribe
const subscribe = (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required." });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email address." });
    }

    const normalizedEmail = email.toLowerCase();

    // Check if already subscribed
    if (subscribers.find((s) => s.email === normalizedEmail)) {
      return res.status(409).json({ success: false, message: "This email is already subscribed." });
    }

    const newSubscriber = {
      id: uuidv4(),
      email: normalizedEmail,
      name: name ? validator.escape(name.trim()) : null,
      subscribedAt: new Date().toISOString(),
      status: "active",
    };

    subscribers.push(newSubscriber);
    console.log(`[NEWSLETTER] New subscriber: ${normalizedEmail}`);

    res.status(201).json({
      success: true,
      message: "Successfully subscribed! Welcome to APEX updates.",
      data: { id: newSubscriber.id },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Subscription failed." });
  }
};

// DELETE /api/newsletter/unsubscribe
const unsubscribe = (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required." });
    }

    const index = subscribers.findIndex((s) => s.email === email.toLowerCase());
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Email not found in subscriber list." });
    }

    subscribers[index].status = "unsubscribed";

    res.json({ success: true, message: "Successfully unsubscribed." });
  } catch (err) {
    res.status(500).json({ success: false, message: "Unsubscribe failed." });
  }
};

// GET /api/newsletter/subscribers  (admin)
const getSubscribers = (req, res) => {
  const active = subscribers.filter((s) => s.status === "active");
  res.json({
    success: true,
    total: subscribers.length,
    active: active.length,
    data: subscribers,
  });
};

module.exports = { subscribe, unsubscribe, getSubscribers };
