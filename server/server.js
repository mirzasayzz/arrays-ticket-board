require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const ticketRoutes = require("./routes/tickets");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Server is running." });
});

app.use("/api/tickets", ticketRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON." });
  }
  return res.status(500).json({ message: "Something went wrong." });
});

async function start() {
  let memoryServer = null;
  let uri = process.env.MONGODB_URI;

  if (!uri) {
    const { MongoMemoryServer } = require("mongodb-memory-server");
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
  });
}

start().catch((err) => {
  console.log("Could not start server: " + err.message);
  process.exit(1);
});
