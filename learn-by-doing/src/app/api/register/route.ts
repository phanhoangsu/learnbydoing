import { NextRequest, NextResponse } from "next/server";
import { validateRegistrationRequest } from "@/lib/validation";
import { handleRegistrationRequest } from "@/controllers/registration.controller";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const validation = validateRegistrationRequest(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.errors.join(" ") },
        { status: 400 }
      );
    }

    const result = await handleRegistrationRequest({
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      currentStatus: body.currentStatus,
      skillNeed: body.skillNeed,
      message: body.message || "",
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Registration API error:", error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid JSON in request body." },
        { status: 400 }
      );
    }

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
