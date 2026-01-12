import { UIMessage } from "ai";
import { getExpertById } from "@/lib/experts";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export function validateChatRequest(
  expertId: string | undefined,
  messages: UIMessage[] | undefined
): ValidationResult {
  if (!expertId) {
    return { isValid: false, error: "Expert ID is required" };
  }

  if (!messages || !Array.isArray(messages)) {
    return { isValid: false, error: "Messages must be an array" };
  }

  const expert = getExpertById(expertId);
  if (!expert) {
    return { isValid: false, error: "Expert not found" };
  }

  return { isValid: true };
}
