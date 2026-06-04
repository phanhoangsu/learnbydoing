import nodemailer from "nodemailer";
import {
  getEmailFrom,
  getEmailUser,
  getEmailPass,
  getEmailHost,
  getEmailPort,
  getEmailTo,
} from "../src/lib/env";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const user = getEmailUser();
    const pass = getEmailPass();
    const from = getEmailFrom();
    const to = getEmailTo();

    let transporter: any;
    if (process.env.EMAIL_HOST && process.env.EMAIL_PORT) {
      transporter = nodemailer.createTransport({
        host: getEmailHost(),
        port: getEmailPort(),
        secure: getEmailPort() === 465,
        auth: { user, pass },
      });
    } else {
      transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user, pass },
      });
    }

    await transporter.verify();

    await transporter.sendMail({
      from,
      to,
      subject: "Test email from your app",
      text: "This is a test email to verify sending is configured correctly.",
    });

    return res.status(200).json({ ok: true });
  } catch (err: any) {
    console.error("Test email error:", err?.message || err);
    return res
      .status(500)
      .json({ error: "Test email failed", detail: err?.message });
  }
}
