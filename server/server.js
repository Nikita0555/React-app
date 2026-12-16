const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const PORT = process.env.PORT || 5000;
const app = express();
const MONGODB_URL =
  process.env.MONGODB_URL ||
  "mongodb+srv://dbUserform:ClinicUser123@cluster0.nj0efhf.mongodb.net/?appName=Cluster0";

const allowedOrigins = [
  "http://localhost:5173",
  "https://willowy-syrniki-scfa63.netlify.app",
  "https://willowy-syrniki-ccfa63.netlify.app",
];

// Middleware
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);
app.use(express.json());

// Database connection
mongoose
  .connect(MONGODB_URL)
  .then(() => console.log("MongoDB is connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  address: String,
  city: String,
  state: String,
  message: String,
});

const User = mongoose.model("User", userSchema);

// Routes
app.get("/", (req, res) => {
  res.send("Backend is working correctly");
});

app.post("/submit", async (req, res) => {
  try {
    const newUser = new User({
      name: req.body.name,
      email: req.body.email,
      address: req.body.address,
      city: req.body.city,
      state: req.body.state,
      message: req.body.message,
    });
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    console.error("Error during submitting:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});