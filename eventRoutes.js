const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

// GET EVENTS
router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// ADD EVENT
router.post("/", async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.json({ message: "Event Added" });
});

module.exports = router;