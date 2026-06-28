import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";
import admin from "firebase-admin";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import sanitizeHtml from "sanitize-html";
import multer from "multer"; // ✅ IMPORTED MULTER

dotenv.config();

const app = express();
// ✅ Changed default to 5001 to avoid AirPlay/Port 5000 conflicts
const PORT = process.env.MAIL_SERVER_PORT || 5001;

// --- Firebase Initialization ---
let db = null;
try {
  if (process.env.FIREBASE_SVC_BASE64) {
    const svc = JSON.parse(
      Buffer.from(process.env.FIREBASE_SVC_BASE64, "base64").toString("utf8")
    );
    
    if (!admin.apps.length) {
      admin.initializeApp({ credential: admin.credential.cert(svc) });
    }
    
    db = admin.firestore();
    console.log("✅ Firebase Admin initialized successfully");
  } else {
    console.warn("⚠️  FIREBASE_SVC_BASE64 missing. Emails will send, but not save to DB.");
  }
} catch (err) {
  console.error("❌ Firebase Init Error:", err.message);
}

// --- Middlewares ---

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:5173",
  "annapurnabyte.com"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        console.warn(`Blocked CORS request from: ${origin}`);
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(express.json());

// --- Rate Limiting & IP Blocking ---
const ipBlocklist = new Map();

function getIp(req) {
  return (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "")
    .split(",")[0]
    .trim();
}

function ipBlockMiddleware(req, res, next) {
  const ip = getIp(req);

  if (
    ip === "::1" || 
    ip === "127.0.0.1" || 
    ip === "::ffff:127.0.0.1" || 
    ip.includes("localhost")
  ) {
    return next();
  }

  const blockedUntil = ipBlocklist.get(ip);
  if (blockedUntil && blockedUntil > Date.now()) {
    return res.status(429).json({ error: "IP blocked. Try again later." });
  }
  next();
}

const sendLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});

// --- Multer Configuration (File Uploads) ---
// Store files in memory (RAM) temporarily to stream directly to Gmail
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
});

// --- Nodemailer Setup ---
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// --- Routes ---

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "Mail server is running",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// 1. Contact Form Route
app.post("/send-email", ipBlockMiddleware, sendLimiter, async (req, res) => {
  const { name, email, message, service } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const cleanName = sanitizeHtml(name, { allowedTags: [] });
  const cleanEmail = sanitizeHtml(email, { allowedTags: [] });
  const cleanMessage = sanitizeHtml(message, { allowedTags: [] });

  try {
    const mailOptions = {
      from: `"${cleanName}" <${process.env.SMTP_USER}>`,
      to: "mahamadimsad@gmail.com", 
      replyTo: cleanEmail,
      subject: `New Inquiry: ${service || "General"} - ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nService: ${service}\n\nMessage:\n${cleanMessage}`,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📩 Contact Form: Email sent from ${cleanEmail}`);

    if (db) {
      await db.collection("mail").add({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
        service: service || "general",
        sentAt: admin.firestore.FieldValue.serverTimestamp(),
        type: "contact_form",
        ip: getIp(req),
      });
    }

    return res.status(200).json({ success: true, message: "Email sent" });
  } catch (error) {
    console.error("❌ Email Error:", error);
    return res.status(500).json({ error: "Failed to send email." });
  }
});

// 2. ✅ NEW: Job Application Route (With File Upload)
app.post("/apply-job", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, phone, address, experience, jobTitle } = req.body;
    const file = req.file;

    // Basic Validation
    if (!name || !email || !file) {
      return res.status(400).json({ error: "Name, Email and Resume are required." });
    }

    const cleanName = sanitizeHtml(name);
    
    // Email Options with Attachment
    const mailOptions = {
      from: `"${cleanName}" <${process.env.SMTP_USER}>`,
      to: "mahamadimsad@gmail.com", // Your email
      replyTo: email,
      subject: `🚀 Job Application: ${jobTitle} - ${cleanName}`,
      text: `
        New Job Application Received!
        
        Job Title: ${jobTitle}
        --------------------------------
        Name: ${cleanName}
        Email: ${email}
        Phone: ${phone}
        Address: ${address}
        Experience: ${experience} years
        
        --------------------------------
        The resume is attached to this email.
      `,
      attachments: [
        {
          filename: `${cleanName.replace(/\s+/g, "_")}_Resume.pdf`,
          content: file.buffer, // File content from memory
          contentType: "application/pdf",
        },
      ],
    };

    await transporter.sendMail(mailOptions);
    console.log(`📩 Career: Application sent for ${email}`);

    // Save metadata to Firebase (without file) if DB is active
    if (db) {
      await db.collection("careers").add({
        name: cleanName,
        email: email,
        jobTitle: jobTitle,
        phone: phone,
        experience: experience,
        sentAt: admin.firestore.FieldValue.serverTimestamp(),
        type: "job_application"
      });
    }

    return res.status(200).json({ success: true, message: "Application sent" });

  } catch (error) {
    console.error("❌ Application Error:", error);
    return res.status(500).json({ error: "Failed to process application" });
  }
});
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║    📧 Annapurna Byte Mail Server                       ║
╠════════════════════════════════════════════════════════╣
║  🚀 URL: http://localhost:${PORT}                      ║
║  🔑 User: ${process.env.SMTP_USER || "Not Set"}        ║
╚════════════════════════════════════════════════════════╝
    `);

    transporter.verify((err) => {
      if (err) {
        console.error("⚠️  SMTP Connection Failed:", err.message);
      } else {
        console.log("✅ SMTP Server is ready to take messages");
      }
    });
  });
}

export default app;