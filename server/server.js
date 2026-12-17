const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { Resend } = require("resend"); 

const PORT = process.env.PORT || 5000;
const app = express();
const MONGODB_URL = process.env.MONGODB_URL;
const resend = new Resend(process.env.RESEND_API_KEY); 

const allowedOrigins = [
  "http://localhost:5173",
  "https://willowy-syrniki-scfa63.netlify.app",
  "https://willowy-syrniki-ccfa63.netlify.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);
app.use(express.json({ limit: "10kb" }));

if (!MONGODB_URL) {
  console.error("Missing MONGODB_URL environment variable");
} else {
  mongoose
    .connect(MONGODB_URL)
    .then(() => console.log("MongoDB is connected"))
    .catch((err) => console.log("MongoDB connection error:", err));
}

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    address: { type: String, trim: true, default: "" },
    city: { type: String, trim: true, default: "" },
    state: { type: String, trim: true, default: "" },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

app.get("/", (req, res) => {
  res.send("Backend is working correctly");
});

app.post("/submit", async (req, res) => {
  try {
    const { name, email, address, city, state, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "Name, email, and message are required." });
    }

    const newUser = new User({
      name,
      email,
      address,
      city,
      state,
      message,
    });


    const savedUser = await newUser.save();

    if (process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL) {
      try {
        await resend.emails.send({
          from: "Bardiya Medical Store <onboarding@resend.dev>",
          to: [process.env.NOTIFY_EMAIL],
          subject: `New Contact Form Submission from ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Address:</strong> ${address || "-"}</p>
            <p><strong>City:</strong> ${city || "-"}</p>
            <p><strong>State:</strong> ${state || "-"}</p>
            <p><strong>Message:</strong> ${message}</p>
          `,
        });
      } catch (emailError) {
        console.error("Email sending failed:", emailError);
      }
    }

    return res.status(201).json(savedUser);
  } catch (error) {
    console.error("Error during submitting:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});