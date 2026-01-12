import { getExpertPrompt } from "@/lib/experts";
import { UserContext } from "@/lib/experts";
import { buildExpertContext } from "@/lib/config/expert-preferences";

export function buildSystemPrompt(
  expertId: string,
  userContext: UserContext
): string {
  const context = buildExpertContext(expertId, userContext);
  const prompt = getExpertPrompt(expertId);

  if (!prompt) {
    throw new Error(`No prompt found for expert: ${expertId}`);
  }

  return prompt(context);
}
