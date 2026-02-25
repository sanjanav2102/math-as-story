const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const filePath = path.join(__dirname, "../data/progress.json");

// Get Progress
router.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json(data);
});

// Save Progress
router.post("/", (req, res) => {
  const { level, score } = req.body;
  const data = { level, score };

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ message: "Progress saved!" });
});

module.exports = router;