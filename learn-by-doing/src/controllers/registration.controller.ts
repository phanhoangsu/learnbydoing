import { RegistrationRequest, RegistrationResponse } from "@/types";
import { saveRegistrationToSheet } from "@/services/googleSheets.service";

export async function handleRegistrationRequest(
  request: RegistrationRequest
): Promise<RegistrationResponse> {
  await saveRegistrationToSheet(request);

  return {
    success: true,
    message: "Registration saved successfully.",
  };
}
