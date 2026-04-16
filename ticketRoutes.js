const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

// CREATE TICKET
router.post("/", async (req, res) => {
  try {
    const ticket = new Ticket(req.body);
    await ticket.save();
    res.json({ message: "Ticket booked" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET USER TICKETS
router.get("/:userId", async (req, res) => {
  try {
    const tickets = await Ticket.find({ userId: req.params.userId });
    res.json(tickets);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;