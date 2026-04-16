const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = new User({ name, email, password });
    await user.save();

    res.status(201).json(user);
  } catch (err) {
    console.log(err); // 👈 IMPORTANT
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;