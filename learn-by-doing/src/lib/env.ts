// Server-side environment variable validation
// This file should only be imported in server-side code (API routes, server components)

export function getOpenAIKey(): string {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    throw new Error("OPENAI_API_KEY is not set in environment variables.");
  }
  return key;
}

export function getOpenAIModel(): string {
  return process.env.OPENAI_MODEL ?? "gpt-4.1-mini";
}

export function getGoogleSheetId(): string {
  const id = process.env.GOOGLE_SHEET_ID;
  if (!id) {
    throw new Error("GOOGLE_SHEET_ID is not set in environment variables.");
  }
  return id;
}

export function getGoogleServiceAccountEmail(): string {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  if (!email) {
    throw new Error(
      "GOOGLE_SERVICE_ACCOUNT_EMAIL is not set in environment variables.",
    );
  }
  return email;
}

export function getGooglePrivateKey(): string {
  const key = process.env.GOOGLE_PRIVATE_KEY;
  if (!key) {
    throw new Error("GOOGLE_PRIVATE_KEY is not set in environment variables.");
  }
  // Strip surrounding quotes that some UIs add, and convert escaped newlines
  const cleaned = key
    .replace(/^['"]|['"]$/g, "")
    .replace(/\\n/g, "\n")
    .trim();
  if (!/-----BEGIN .*PRIVATE KEY-----/.test(cleaned)) {
    throw new Error(
      "GOOGLE_PRIVATE_KEY appears malformed. Ensure you pasted the `private_key` value from the service account JSON, and escaped real newlines as \\\n if required by your hosting UI.",
    );
  }
  return cleaned;
}

export function getEmailHost(): string {
  const host = process.env.EMAIL_HOST;
  if (!host) {
    throw new Error("EMAIL_HOST is not set in environment variables.");
  }
  return host;
}

export function getEmailPort(): number {
  const port = process.env.EMAIL_PORT;
  if (!port) {
    throw new Error("EMAIL_PORT is not set in environment variables.");
  }
  const parsed = parseInt(port, 10);
  if (isNaN(parsed)) {
    throw new Error("EMAIL_PORT must be a valid number.");
  }
  return parsed;
}

export function getEmailUser(): string {
  const user = process.env.EMAIL_USER;
  if (!user) {
    throw new Error("EMAIL_USER is not set in environment variables.");
  }
  return user;
}

export function getEmailPass(): string {
  const pass = process.env.EMAIL_PASS;
  if (!pass) {
    throw new Error("EMAIL_PASS is not set in environment variables.");
  }
  return pass;
}

export function getEmailFrom(): string {
  const from = process.env.EMAIL_FROM;
  if (!from) {
    throw new Error("EMAIL_FROM is not set in environment variables.");
  }
  return from;
}

export function getEmailTo(): string {
  return process.env.EMAIL_TO ?? "suhoang0971@gmail.com";
}
