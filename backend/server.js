require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");

const testimonialRoutes = require("./routes/testimonial");
const contactRoutes = require("./routes/contact");

const app = express();


const allowedOrigins = [
  process.env.CLIENT_URL,
  ...(process.env.NODE_ENV !== 'production'
    ? ['http://localhost:5173', 'http://127.0.0.1:5173']
    : []),
]
  .filter(Boolean)
  .map((url) => url.trim().replace(/\/+$/, ''));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.warn('Blocked CORS origin:', origin);
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);


app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

// Root Route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Portfolio API is running",
  });
});

// Render Health Check Endpoint
app.get("/health", (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    status: dbReady ? "ok" : "degraded",
    uptime: process.uptime(),
    db: dbReady ? "connected" : "disconnected",
  });
});

app.use("/api/testimonials", testimonialRoutes);
app.use("/api/contact", contactRoutes);

app.get("/test-mail", async (req, res) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      ...(process.env.NODE_ENV !== "production" && {
        tls: { rejectUnauthorized: false },
      }),
    });

    await transporter.verify();
    res.status(200).send("SMTP Working");
  } catch (err) {
    console.error(err);
    res.status(500).send("SMTP Failed: " + err.message);
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
