import type { ModelConfig } from "@/lib/models";
import { findModelKey } from "./model-factory";

export function setModelHeaders(
  response: Response,
  config: ModelConfig
): void {
  const modelKey = findModelKey(config);
  response.headers.set("X-Model-Provider", config.provider);
  response.headers.set("X-Model-Id", config.modelId);
  response.headers.set("X-Model-Name", config.displayName);
  response.headers.set("X-Model-Key", modelKey);
}
