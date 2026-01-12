import { google } from "@ai-sdk/google";
import { createGateway } from "ai";
import { AVAILABLE_MODELS, DEFAULT_MODEL, type ModelConfig } from "@/lib/models";

const gateway = createGateway({
  apiKey: process.env.AI_GATEWAY_API_KEY,
});

type ModelInstance = ReturnType<typeof google> | ReturnType<typeof gateway>;

export interface ModelResult {
  model: ModelInstance;
  config: ModelConfig;
}

function createModelInstance(config: ModelConfig): ModelInstance {
  return config.provider === "google"
    ? google(config.modelId)
    : gateway(config.modelId);
}

export function getModel(modelKey: string | undefined): ModelResult {
  const key = modelKey || DEFAULT_MODEL;
  const config = AVAILABLE_MODELS[key];

  if (!config) {
    const defaultConfig = AVAILABLE_MODELS[DEFAULT_MODEL];
    return {
      model: createModelInstance(defaultConfig),
      config: defaultConfig,
    };
  }

  return {
    model: createModelInstance(config),
    config,
  };
}

export function findModelKey(config: ModelConfig): string {
  const key = Object.keys(AVAILABLE_MODELS).find(
    (k) =>
      AVAILABLE_MODELS[k].provider === config.provider &&
      AVAILABLE_MODELS[k].modelId === config.modelId
  );
  return key || DEFAULT_MODEL;
}
