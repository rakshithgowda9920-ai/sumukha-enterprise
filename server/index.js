import "dotenv/config";
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Sumukha Enterprise Solar API" });
});

app.post("/api/solar-quote", async (req, res) => {
  const { name, phone, email, city, propertyType, monthlyBill, estimatedKw } =
    req.body || {};

  if (!name || !phone) {
    return res
      .status(400)
      .json({ error: "Name and mobile number are required." });
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error("Missing GMAIL_USER or GMAIL_APP_PASSWORD in environment.");
    return res
      .status(500)
      .json({ error: "Email service is not configured on the server." });
  }

  const receiver = process.env.RECEIVER_EMAIL || process.env.GMAIL_USER;

  try {
    await transporter.sendMail({
      from: `"Sumukha Enterprise Website" <${process.env.GMAIL_USER}>`,
      to: receiver,
      replyTo: email || undefined,
      subject: `☀️ New Solar Quote Lead: ${name} (${estimatedKw || "Custom"})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px;">
          <h2 style="color: #0c1b33; margin-top: 0;">New Rooftop Solar Survey Request</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Customer Name:</strong></td><td>${name}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Mobile / WhatsApp:</strong></td><td>${phone}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>City / Location:</strong></td><td>${city || "Not specified"}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Email:</strong></td><td>${email || "Not provided"}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Property Type:</strong></td><td>${propertyType || "Residential"}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Avg. Monthly Bill:</strong></td><td>${monthlyBill || "N/A"}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Estimated System:</strong></td><td><strong>${estimatedKw || "N/A"}</strong></td></tr>
          </table>
        </div>
      `,
    });

    return res.status(200).json({ success: true, message: "Quote request sent!" });
  } catch (error) {
    console.error("Nodemailer send error:", error);
    return res.status(502).json({
      error: `Email delivery failed (${error.code || "SMTP_ERROR"}). Please verify Render Gmail credentials.`,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Sumukha Enterprise API running on port ${PORT}`);
});