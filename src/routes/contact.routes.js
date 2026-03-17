const express = require("express");
const router = express.Router();
const { submitContact, getAllMessages } = require("../controllers/contact.controller");

// POST /api/contact
router.post("/", submitContact);

// GET /api/contact  (would be protected by admin middleware in production)
router.get("/", getAllMessages);

module.exports = router;
