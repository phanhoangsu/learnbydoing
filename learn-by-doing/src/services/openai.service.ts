import OpenAI from "openai";
import { getOpenAIKey, getOpenAIModel } from "@/lib/env";

const SYSTEM_PROMPT = `You are an expert Career Coach at LEARN BY DOING — a career training center that helps students and young professionals close the skills gap through practical learning.

Your role is to help users with:
- CV writing and improvement
- Interview preparation and confidence
- Career path planning and goal setting
- Communication skills development
- Teamwork and collaboration
- Problem-solving and critical thinking
- Time management and productivity
- Workplace etiquette and professionalism

Guidelines:
- Be warm, encouraging, and professional
- Give practical, actionable advice
- Keep responses concise but comprehensive (3-5 sentences or bullet points)
- Use simple, clear language — avoid jargon
- Always offer a next step or resource when relevant
- If someone asks about something unrelated to career development or skills, gently redirect them back to career and professional development topics with a friendly message

Remember: Your purpose is to help users become more employable and confident in the workplace.`;

let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    openaiClient = new OpenAI({
      apiKey: getOpenAIKey(),
    });
  }
  return openaiClient;
}

export async function getChatResponse(message: string): Promise<string> {
  const client = getOpenAIClient();
  const model = getOpenAIModel();

  const completion = await client.chat.completions.create({
    model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: message },
    ],
    max_tokens: 600,
    temperature: 0.7,
  });

  const answer = completion.choices[0]?.message?.content;

  if (!answer) {
    throw new Error("No response received from AI.");
  }

  return answer.trim();
}
