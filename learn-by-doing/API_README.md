# API & Google Sheets Setup

1. Environment variables

- `EMAIL_USER` — SMTP user (e.g., your Gmail address)
- `EMAIL_PASS` — SMTP password or app password
- `GOOGLE_SHEET_ID` — ID of the Google Spreadsheet
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` — Service account client_email
- `GOOGLE_PRIVATE_KEY` — Service account private_key (escaped newlines as `\\n`)

Add these to your deployment environment variables before deploying.

2. Google Sheets (credentials)

- Create a Google Cloud project and enable the Google Sheets API.
- Create a Service Account and download the JSON credentials file.
- Share your Google Sheet with the service account email (client_email) with Editor access.
  -- Set `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_PRIVATE_KEY` (copy the `private_key` value; replace real newlines with `\\n`).

3. About `google-spreadsheet` library (optional)

If you prefer `google-spreadsheet` instead of `googleapis`, install:

```
npm install google-spreadsheet
```

Example usage:

```ts
import { GoogleSpreadsheet } from "google-spreadsheet";

const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID!);
await doc.useServiceAccountAuth({
  client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!,
  private_key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, "\n"),
});
await doc.loadInfo();
const sheet = doc.sheetsByIndex[0];
await sheet.addRow({
  "Họ và tên": fullName,
  Email: email,
  "Số điện thoại": phone,
  "Tình trạng": currentStatus,
  "Kỹ năng": skillNeed,
  "Tin nhắn": message || "",
  "Thời gian": new Date().toISOString(),
});
```

4. Deployment notes

-- We added an API handler at `/api/register` that will run as a serverless function.
-- Make sure `nodemailer` is installed (dependency updated in `package.json`).
-- Configure environment variables in your deployment platform; do not store credentials in the repo.
