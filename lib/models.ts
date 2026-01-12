export type ModelProvider = "google" | "openai";
export type ModelId = "gemini-2.5-flash" | "openai/gpt-4o-mini";

export interface ModelConfig {
  provider: ModelProvider;
  modelId: ModelId;
  displayName: string;
}

export const AVAILABLE_MODELS: Record<string, ModelConfig> = {
  "google-gemini-2.5-flash": {
    provider: "google",
    modelId: "gemini-2.5-flash",
    displayName: "Google Gemini 2.5 Flash",
  },
  "openai-gpt-4.1-mini": {
    provider: "openai",
    modelId: "openai/gpt-4o-mini",
    displayName: "OpenAI GPT-4o Mini",
  },
};

export const DEFAULT_MODEL = "google-gemini-2.5-flash";
