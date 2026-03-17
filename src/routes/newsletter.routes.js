const express = require("express");
const router = express.Router();
const { subscribe, unsubscribe, getSubscribers } = require("../controllers/newsletter.controller");

// POST /api/newsletter/subscribe
router.post("/subscribe", subscribe);

// DELETE /api/newsletter/unsubscribe
router.delete("/unsubscribe", unsubscribe);

// GET /api/newsletter/subscribers  (admin)
router.get("/subscribers", getSubscribers);

module.exports = router;
