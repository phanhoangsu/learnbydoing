import { ChatRequest, ChatResponse } from "@/types";
import { getChatResponse } from "@/services/openai.service";

export async function handleChatRequest(
  request: ChatRequest
): Promise<ChatResponse> {
  const { message } = request;

  const answer = await getChatResponse(message);

  return { answer };
}
