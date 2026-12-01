const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP2GO_HOST || "mail.smtp2go.com",
  port: Number(process.env.SMTP2GO_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP2GO_USER,
    pass: process.env.SMTP2GO_PASS,
  },
  ...(process.env.NODE_ENV !== "production" && {
    tls: { rejectUnauthorized: false },
  }),
});

router.post("/", async (req, res) => {
  const { name, email, phone, service, budget, idea } = req.body;

  if (
    !name?.trim() ||
    !email?.trim() ||
    !phone?.trim() ||
    !service?.trim() ||
    !idea?.trim()
  ) {
    return res
      .status(400)
      .json({ message: "Name, email, phone, inquiry type, and message are required." });
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SENDER_EMAIL}>`,
      to: process.env.MY_EMAIL || process.env.EMAIL_USER,
      replyTo: email.trim(),
      subject: `Portfolio Inquiry: ${service.trim()} — ${name.trim()}`,
      text: [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Phone: ${phone.trim()}`,
        `Inquiry Type: ${service.trim()}`,
        `Budget: ${budget ? `INR ${budget.trim()}` : "Not specified"}`,
        "",
        "Message:",
        idea.trim(),
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2>New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${name.trim()}</p>
          <p><strong>Email:</strong> ${email.trim()}</p>
          <p><strong>Phone:</strong> ${phone.trim()}</p>
          <p><strong>Inquiry Type:</strong> ${service.trim()}</p>
          <p><strong>Budget:</strong> ${budget ? `INR ${budget.trim()}` : "Not specified"}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-line;">${idea.trim()}</p>
        </div>
      `,
    });

    return res.status(200).json({ message: "Message sent successfully." });
  } catch (err) {
    console.error("Contact Mail Error:", err);
    return res.status(500).json({ message: "Failed to send message." });
  }
});

module.exports = router;