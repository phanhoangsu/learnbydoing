import { NextRequest, NextResponse } from "next/server";
import { validateChatRequest } from "@/lib/validation";
import { handleChatRequest } from "@/controllers/chat.controller";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const validation = validateChatRequest(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.errors.join(" ") },
        { status: 400 }
      );
    }

    const result = await handleChatRequest({ message: body.message });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Chat API error:", error);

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
