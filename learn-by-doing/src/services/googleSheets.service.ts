import { google } from "googleapis";
import {
  getGoogleSheetId,
  getGoogleServiceAccountEmail,
  getGooglePrivateKey,
} from "@/lib/env";
import { RegistrationRequest } from "@/types";

export async function saveRegistrationToSheet(
  data: RegistrationRequest
): Promise<void> {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: getGoogleServiceAccountEmail(),
      private_key: getGooglePrivateKey(),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheetId = getGoogleSheetId();

  const timestamp = new Date().toISOString();

  const values = [
    [
      timestamp,
      data.fullName,
      data.email,
      data.phone,
      data.currentStatus,
      data.skillNeed,
      data.message || "",
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Sheet1!A:G",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values,
    },
  });
}
