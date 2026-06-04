// Validation utilities

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\+\-\(\)]{7,20}$/;
  return phoneRegex.test(phone);
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateChatRequest(body: unknown): ValidationResult {
  const errors: string[] = [];

  if (!body || typeof body !== "object") {
    errors.push("Request body must be a JSON object.");
    return { valid: false, errors };
  }

  const { message } = body as Record<string, unknown>;

  if (!isNonEmptyString(message)) {
    errors.push("message is required and must be a non-empty string.");
  } else if ((message as string).length > 2000) {
    errors.push("message must not exceed 2000 characters.");
  }

  return { valid: errors.length === 0, errors };
}

export function validateRegistrationRequest(body: unknown): ValidationResult {
  const errors: string[] = [];

  if (!body || typeof body !== "object") {
    errors.push("Request body must be a JSON object.");
    return { valid: false, errors };
  }

  const { fullName, email, phone, currentStatus, skillNeed, message } =
    body as Record<string, unknown>;

  if (!isNonEmptyString(fullName)) {
    errors.push("fullName is required.");
  }

  if (!isNonEmptyString(email)) {
    errors.push("email is required.");
  } else if (!isValidEmail(email as string)) {
    errors.push("email format is invalid.");
  }

  if (!isNonEmptyString(phone)) {
    errors.push("phone is required.");
  }

  if (!isNonEmptyString(currentStatus)) {
    errors.push("currentStatus is required.");
  }

  if (!isNonEmptyString(skillNeed)) {
    errors.push("skillNeed is required.");
  }

  if (message !== undefined && typeof message !== "string") {
    errors.push("message must be a string.");
  }

  return { valid: errors.length === 0, errors };
}
