import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const DATA_DIR = IS_SERVERLESS
  ? path.join("/tmp", "unigrow-data")
  : path.resolve(__dirname, "data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "subscribers.json");

export const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json({ limit: "1mb" }));

async function ensureJsonFile(filePath: string) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, "[]\n", "utf-8");
  }
}

async function appendRecord<T>(filePath: string, record: T): Promise<boolean> {
  try {
    await ensureJsonFile(filePath);
    const raw = await fs.readFile(filePath, "utf-8");
    let list: T[] = [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) list = parsed as T[];
    } catch {
      list = [];
    }
    list.push(record);
    await fs.writeFile(filePath, JSON.stringify(list, null, 2) + "\n", "utf-8");
    return true;
  } catch (err) {
    console.warn("Local JSON persistence unavailable:", err);
    return false;
  }
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string) {
  const digits = phone.replace(/[^\d]/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "unigrow-landscapes-api",
    environment: IS_SERVERLESS ? "serverless" : "node",
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/enquiries", async (req, res) => {
  try {
    const {
      fullName = "",
      email = "",
      phone = "",
      location = "",
      serviceRequired = "",
      projectType = "",
      projectArea = "",
      message = "",
      productName = "",
      sourcePage = "contact",
    } = req.body ?? {};

    const errors: Record<string, string> = {};
    if (String(fullName).trim().length < 2) {
      errors.fullName = "Please enter your full name (minimum 2 characters).";
    }
    if (!isValidEmail(String(email).trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!isValidPhone(String(phone).trim())) {
      errors.phone = "Please enter a valid 10+ digit mobile number.";
    }
    if (String(location).trim().length < 2) {
      errors.location = "Please specify your city or project location.";
    }
    if (!String(serviceRequired).trim() && !String(productName).trim()) {
      errors.serviceRequired = "Please select a service or product.";
    }
    if (String(message).trim().length < 5) {
      errors.message = "Please describe your requirement (minimum 5 characters).";
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        error: "Validation failed. Please review the highlighted fields.",
        fields: errors,
      });
      return;
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, "");
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const referenceId = `UG-${dateStamp}-${suffix}`;

    const entry = {
      id: referenceId,
      createdAt: now.toISOString(),
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      location: String(location).trim(),
      serviceRequired: String(serviceRequired).trim(),
      projectType: String(projectType).trim() || "Not specified",
      projectArea: String(projectArea).trim() || "Not specified",
      productName: String(productName).trim() || undefined,
      message: String(message).trim(),
      sourcePage: String(sourcePage).trim(),
    };

    const persisted = await appendRecord(ENQUIRIES_FILE, entry);

    let emailDelivered = false;
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
        await transporter.sendMail({
          from: `"Unigrow Website" <${process.env.SMTP_USER}>`,
          to: process.env.ENQUIRY_TO_EMAIL || "info@unigrowlandscapes.com",
          replyTo: entry.email,
          subject: `[${entry.id}] New Enquiry: ${entry.productName || entry.serviceRequired} — ${entry.fullName}`,
          text: [
            `Reference: ${entry.id}`,
            `Name: ${entry.fullName}`,
            `Email: ${entry.email}`,
            `Mobile: ${entry.phone}`,
            `Location: ${entry.location}`,
            `Service: ${entry.serviceRequired}`,
            `Project Type: ${entry.projectType}`,
            `Approx. Area: ${entry.projectArea}`,
            entry.productName ? `Product: ${entry.productName}` : "",
            `Source: ${entry.sourcePage}`,
            "",
            `Message:\n${entry.message}`,
          ]
            .filter(Boolean)
            .join("\n"),
        });
        emailDelivered = true;
      } catch (mailErr) {
        console.warn("SMTP email delivery failed:", mailErr);
      }
    }

    let supabaseSynced = false;
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      try {
        const sbResp = await fetch(`${process.env.SUPABASE_URL}/rest/v1/enquiries`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
            Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify(entry),
        });
        if (sbResp.ok) {
          supabaseSynced = true;
        } else {
          console.warn("Supabase sync returned status:", sbResp.status);
        }
      } catch (sbErr) {
        console.warn("Supabase enquiry sync failed:", sbErr);
      }
    }

    if (!persisted && !emailDelivered && !supabaseSynced) {
      res.status(503).json({
        ok: false,
        error:
          "Enquiry storage and email delivery are not configured in this deployment. Please contact +91 7904883484 or info@unigrowlandscapes.com directly.",
      });
      return;
    }

    res.status(201).json({
      ok: true,
      id: entry.id,
      createdAt: entry.createdAt,
      persisted,
      emailDelivered,
      supabaseSynced,
      message: `Enquiry ${entry.id} recorded successfully. Our Coimbatore / Dharmapuri team will contact you shortly.`,
    });
  } catch (err) {
    console.error("Enquiry API error:", err);
    res.status(500).json({
      ok: false,
      error: "Unable to record your enquiry right now. Please contact +91 7904883484 or info@unigrowlandscapes.com directly.",
    });
  }
});

app.post("/api/newsletter", async (req, res) => {
  try {
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: "Please provide a valid email address." });
      return;
    }

    let saved = false;
    try {
      await ensureJsonFile(SUBSCRIBERS_FILE);
      const raw = await fs.readFile(SUBSCRIBERS_FILE, "utf-8");
      let list: Array<{ email: string; subscribedAt: string }> = [];
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          list = parsed as Array<{ email: string; subscribedAt: string }>;
        }
      } catch {
        list = [];
      }
      if (!list.some((item) => item.email === email)) {
        list.push({ email, subscribedAt: new Date().toISOString() });
        await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(list, null, 2) + "\n", "utf-8");
      }
      saved = true;
    } catch (err) {
      console.warn("Newsletter persistence unavailable:", err);
    }

    if (!saved) {
      res.status(503).json({
        ok: false,
        error: "Subscription storage is unavailable right now. Please email info@unigrowlandscapes.com.",
      });
      return;
    }

    res.status(201).json({
      ok: true,
      message: "Subscribed to Unigrow seasonal gardening notes.",
    });
  } catch (err) {
    console.error("Newsletter API error:", err);
    res.status(500).json({ ok: false, error: "Subscription failed. Please try again later." });
  }
});

// Serve built frontend when running as a standalone Node/Express server
if (!IS_SERVERLESS) {
  const distDir = path.resolve(__dirname, "..", "dist");
  app.use(express.static(distDir));
  app.get("*", async (req, res, next) => {
    if (req.path.startsWith("/api")) {
      next();
      return;
    }
    try {
      await fs.access(path.join(distDir, "index.html"));
      res.sendFile(path.join(distDir, "index.html"));
    } catch {
      res.status(404).json({ error: "Frontend build not found. Run npm run build first." });
    }
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Unigrow API server listening on http://localhost:${PORT}`);
  });
}

export default app;
