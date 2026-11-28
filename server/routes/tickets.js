const express = require("express");
const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");

const router = express.Router();

const priorities = ["Low", "Medium", "High"];
const categories = [
  "Billing",
  "Login",
  "Payment",
  "Mobile App",
  "Website",
  "Account",
  "Delivery",
  "Other",
];
const statuses = ["Open", "In Progress", "Resolved", "Closed"];

function checkId(req, res) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400).json({ message: "Ticket id is not valid." });
    return false;
  }
  return true;
}

router.post("/", async (req, res) => {
  const { title, description, priority, category } = req.body;

  if (!title || title.trim().length === 0) {
    return res.status(400).json({ message: "Title is required." });
  }

  if (title.trim().length < 3) {
    return res
      .status(400)
      .json({ message: "Title must be at least 3 characters long." });
  }

  if (!description || description.trim().length === 0) {
    return res.status(400).json({ message: "Description is required." });
  }

  if (priority && !priorities.includes(priority)) {
    return res.status(400).json({ message: "Priority is not valid." });
  }

  if (category && !categories.includes(category)) {
    return res.status(400).json({ message: "Category is not valid." });
  }

  try {
    const ticket = await Ticket.create({
      title: title.trim(),
      description: description.trim(),
      priority: priority || "Medium",
      category: category || "Other",
    });
    return res.status(201).json(ticket);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  const { status, priority, search } = req.query;
  const filter = {};

  if (status) {
    if (!statuses.includes(status)) {
      return res.status(400).json({ message: "Status is not valid." });
    }
    filter.status = status;
  }

  if (priority) {
    if (!priorities.includes(priority)) {
      return res.status(400).json({ message: "Priority is not valid." });
    }
    filter.priority = priority;
  }

  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  try {
    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    return res.json(tickets);
  } catch (err) {
    return res.status(500).json({ message: "Could not load tickets." });
  }
});

router.get("/:id", async (req, res) => {
  if (!checkId(req, res)) {
    return;
  }

  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    return res.status(404).json({ message: "Ticket not found." });
  }

  return res.json(ticket);
});

router.patch("/:id/status", async (req, res) => {
  if (!checkId(req, res)) {
    return;
  }

  const { status } = req.body;

  if (!status || !statuses.includes(status)) {
    return res.status(400).json({ message: "Status is not valid." });
  }

  const ticket = await Ticket.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  if (!ticket) {
    return res.status(404).json({ message: "Ticket not found." });
  }

  return res.json(ticket);
});

router.delete("/:id", async (req, res) => {
  if (!checkId(req, res)) {
    return;
  }

  const ticket = await Ticket.findByIdAndDelete(req.params.id);

  if (!ticket) {
    return res.status(404).json({ message: "Ticket not found." });
  }

  return res.json({ message: "Ticket deleted." });
});

module.exports = router;
