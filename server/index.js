import "dotenv/config";
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// Verify SMTP connection on startup
transporter.verify((err) => {
  if (err) {
    console.error("SMTP transporter verification failed:", err.message);
  } else {
    console.log("Mail server ready to send solar quote leads.");
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "sumukha-enterprise-api" });
});

app.post("/api/solar-quote", async (req, res) => {
  const {
    name,
    phone,
    email,
    city,
    propertyType,
    monthlyBill,
    estimatedKw,
  } = req.body;

  if (!name || !phone) {
    return res.status(400).json({
      error: "Name and phone number are required.",
    });
  }

  const targetEmail = process.env.RECEIVER_EMAIL || process.env.GMAIL_USER;

  try {
    await transporter.sendMail({
      from: `"Sumukha Enterprise Website" <${process.env.GMAIL_USER}>`,
      to: targetEmail,
      replyTo: email || process.env.GMAIL_USER,
      subject: `New Solar Site Survey Lead: ${name} (${estimatedKw || "Custom kW"})`,
      text: [
        `New Rooftop Solar Lead — Sumukha Enterprise`,
        `------------------------------------------`,
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `City / Locality: ${city || "Not provided"}`,
        `Property Type: ${propertyType || "Residential"}`,
        `Monthly Bill: ₹${monthlyBill || "Not specified"}`,
        `Estimated System Size: ${estimatedKw || "Not specified"}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
          <h2 style="color: #0b57b7; margin-bottom: 8px;">New Solar Quote Request — Sumukha Enterprise</h2>
          <table cellpadding="6" cellspacing="0" style="border-collapse: collapse; width: 100%; max-width: 520px;">
            <tr><td><strong>Name:</strong></td><td>${name}</td></tr>
            <tr><td><strong>Phone / WhatsApp:</strong></td><td>${phone}</td></tr>
            <tr><td><strong>Email:</strong></td><td>${email || "Not provided"}</td></tr>
            <tr><td><strong>City / Locality:</strong></td><td>${city || "Not provided"}</td></tr>
            <tr><td><strong>Property Type:</strong></td><td>${propertyType || "Residential"}</td></tr>
            <tr><td><strong>Monthly Bill:</strong></td><td>₹${monthlyBill || "Not specified"}</td></tr>
            <tr><td><strong>Estimated Size:</strong></td><td>${estimatedKw || "Not specified"}</td></tr>
          </table>
        </div>
      `,
    });

    return res.status(200).json({ success: true, message: "Quote sent" });
  } catch (error) {
    console.error("Failed to send solar quote email:", error);
    return res.status(500).json({
      error: "Failed to send email notification.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Sumukha Enterprise server running on http://localhost:${PORT}`);
});