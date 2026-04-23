const express = require("express");
const Grievance = require("../models/Grievance");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE
router.post("/grievances", auth, async (req, res) => {
  try {
    const grievance = new Grievance(req.body);
    await grievance.save();
    res.json(grievance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL
router.get("/grievances", auth, async (req, res) => {
  const data = await Grievance.find();
  res.json(data);
});

// GET BY ID
router.get("/grievances/:id", auth, async (req, res) => {
  const data = await Grievance.findById(req.params.id);
  res.json(data);
});

// UPDATE
router.put("/grievances/:id", auth, async (req, res) => {
  const data = await Grievance.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
});

// DELETE
router.delete("/grievances/:id", auth, async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted successfully" });
});

// SEARCH
router.get("/grievances/search", auth, async (req, res) => {
  const { title } = req.query;

  const data = await Grievance.find({
    title: { $regex: title, $options: "i" }
  });

  res.json(data);
});

module.exports = router;