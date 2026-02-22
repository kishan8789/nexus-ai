const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ Production Ready Port
const PORT = process.env.PORT || 5000;

// ✅ Secure CORS (Allow All for Now – can restrict later)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

/* =========================
    DATABASE CONNECTION
========================= */

// ✅ Production Mongo Connection (Render Compatible)
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/customerAI";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1);
  });

/* =========================
    MODELS
========================= */

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  visits: { type: Number, default: 0 },
  purchases: { type: Number, default: 0 },
  engagementScore: { type: Number, default: 0 },
  stage: { 
    type: String, 
    enum: ["Awareness", "Consideration", "Purchase", "Unknown"], 
    default: "Awareness" 
  },
}, { timestamps: true });

const Customer = mongoose.model("Customer", CustomerSchema);

/* =========================
    ROUTES
========================= */

// Health Check Route (Important for Render)
app.get("/", (req, res) => {
  res.json({ 
    status: "Nexus AI Engine Running",
    uptime: process.uptime()
  });
});

// ➕ Add Customer
app.post("/api/customers", async (req, res) => {
  try {
    const { name, email, visits = 0, purchases = 0 } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and Email are required" });
    }

    const score = Math.min(100, (Number(visits) * 6) + (Number(purchases) * 25));

    const stage = purchases > 0 
      ? "Purchase" 
      : (visits >= 5 ? "Consideration" : "Awareness");

    const customer = await Customer.create({
      name,
      email,
      visits,
      purchases,
      engagementScore: score,
      stage
    });

    console.log(`📈 New Node Added: ${name}`);

    res.status(201).json(customer);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 📥 Get All Customers
app.get("/api/customers", async (req, res) => {
  try {
    const data = await Customer.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch data" });
  }
});

// 📊 Analytics Data
app.get("/api/analytics", async (req, res) => {
  try {
    const customers = await Customer.find();

    const stats = {
      Awareness: 0,
      Consideration: 0,
      Purchase: 0
    };

    customers.forEach(c => {
      if (stats[c.stage] !== undefined) {
        stats[c.stage]++;
      }
    });

    res.json({
      totalCustomers: customers.length,
      stageDistribution: stats
    });

  } catch (err) {
    res.status(500).json({ message: "Analytics synchronization failed" });
  }
});

/* =========================
    SERVER START
========================= */

app.listen(PORT, () => {
  console.log(`🚀 Nexus AI Engine running on port ${PORT}`);
});