const { v4: uuidv4 } = require("uuid");
const validator = require("validator");
const { contactMessages } = require("../data/store");

// POST /api/contact
const submitContact = (req, res) => {
  try {
    const { name, email, company, message, type = "general" } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Name, email, and message are required." });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email address." });
    }
    if (message.length < 10) {
      return res.status(400).json({ success: false, message: "Message must be at least 10 characters." });
    }
    if (message.length > 1000) {
      return res.status(400).json({ success: false, message: "Message must be under 1000 characters." });
    }

    const newMessage = {
      id: uuidv4(),
      name: validator.escape(name.trim()),
      email: email.toLowerCase(),
      company: company ? validator.escape(company.trim()) : null,
      message: validator.escape(message.trim()),
      type, // general | sales | support | enterprise
      status: "new",
      createdAt: new Date().toISOString(),
    };

    contactMessages.push(newMessage);

    // In production: send email notification here (nodemailer / SendGrid)
    console.log(`[CONTACT] New message from ${newMessage.name} <${newMessage.email}>`);

    res.status(201).json({
      success: true,
      message: "Message received! We'll get back to you within 24 hours.",
      data: { id: newMessage.id },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to send message." });
  }
};

// GET /api/contact  (protected — admin only in production)
const getAllMessages = (req, res) => {
  res.json({
    success: true,
    count: contactMessages.length,
    data: contactMessages,
  });
};

module.exports = { submitContact, getAllMessages };
