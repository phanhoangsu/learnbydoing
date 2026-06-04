import nodemailer from "nodemailer";
import { saveRegistrationToSheet } from "../src/services/googleSheets.service";
import {
  getEmailFrom,
  getEmailTo,
  getEmailUser,
  getEmailPass,
  getEmailHost,
  getEmailPort,
} from "../src/lib/env";

type RegistrationPayload = {
  fullName: string;
  email: string;
  phone: string;
  currentStatus: string;
  skillNeed: string;
  message?: string;
};

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body: RegistrationPayload = req.body;

    // Basic validation
    const required = [
      "fullName",
      "email",
      "phone",
      "currentStatus",
      "skillNeed",
    ];
    for (const key of required) {
      if (!body || !body[key as keyof RegistrationPayload]) {
        return res.status(400).json({ error: `${key} is required` });
      }
    }

    // Save to Google Sheets (uses existing service)
    try {
      await saveRegistrationToSheet(body as any);
    } catch (err) {
      console.error("Google Sheets error:", err);
      // continue — we still attempt to send email even if sheet fails
    }

    // Send notification email using configured env helpers
    let transporter: any;
    try {
      const user = getEmailUser();
      const pass = getEmailPass();
      const from = getEmailFrom();
      const host = process.env.EMAIL_HOST ? getEmailHost() : undefined;
      const port = process.env.EMAIL_PORT ? getEmailPort() : undefined;

      if (host && port) {
        transporter = nodemailer.createTransport({
          host,
          port,
          secure: port === 465,
          auth: { user, pass },
        });
      } else {
        // fallback to Gmail service when host/port not provided
        transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user, pass },
        });
      }

      // verify transporter
      await transporter.verify();

      const mailHtml = `
      <h2>New Registration</h2>
      <p><strong>Full Name:</strong> ${body.fullName}</p>
      <p><strong>Email:</strong> ${body.email}</p>
      <p><strong>Phone:</strong> ${body.phone}</p>
      <p><strong>Current Status:</strong> ${body.currentStatus}</p>
      <p><strong>Skill Need:</strong> ${body.skillNeed}</p>
      <p><strong>Message:</strong> ${body.message || "(none)"}</p>
    `;

      const to = process.env.EMAIL_TO ? getEmailTo() : "suhoang0971@gmail.com";

      await transporter.sendMail({
        from: getEmailFrom(),
        to,
        subject: `New registration from ${body.fullName}`,
        html: mailHtml,
      });
    } catch (err: any) {
      console.error("Email send error:", err?.message || err);
      return res
        .status(500)
        .json({ error: "Failed to send email", detail: err?.message });
    }

    return res.status(200).json({ ok: true });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
