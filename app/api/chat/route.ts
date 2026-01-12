import { convertToModelMessages, streamText, UIMessage } from "ai";
import { UserContext } from "@/lib/experts";
import { NextRequest } from "next/server";
import { DEFAULT_USER_CONTEXT } from "@/lib/config/expert-preferences";
import { getModel } from "@/lib/utils/model-factory";
import { setModelHeaders } from "@/lib/utils/response-headers";
import { validateChatRequest } from "@/lib/utils/request-validator";
import { buildSystemPrompt } from "@/lib/utils/system-prompt-builder";

export const runtime = "edge";

interface ChatRequestBody {
  messages: UIMessage[];
  expertId: string;
  userContext?: Partial<UserContext>;
  model?: string;
}

function mergeUserContext(clientContext?: Partial<UserContext>): UserContext {
  return {
    NAME: clientContext?.NAME ?? DEFAULT_USER_CONTEXT.NAME,
    LOCATION: clientContext?.LOCATION ?? DEFAULT_USER_CONTEXT.LOCATION,
    USER_CONTEXT:
      clientContext?.USER_CONTEXT ?? DEFAULT_USER_CONTEXT.USER_CONTEXT,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body: ChatRequestBody = await req.json();
    const { messages, expertId, userContext: clientUserContext, model } = body;

    const validation = validateChatRequest(expertId, messages);
    if (!validation.isValid) {
      return new Response(validation.error, { status: 400 });
    }

    const { model: modelInstance, config } = getModel(model);
    const userContext = mergeUserContext(clientUserContext);
    const systemPrompt = buildSystemPrompt(expertId, userContext);

    const result = streamText({
      model: modelInstance,
      system: systemPrompt,
      messages: await convertToModelMessages(messages),
      onError(error) {
        console.error("Error in chat API:", error);
      },
    });

    const response = result.toUIMessageStreamResponse();
    setModelHeaders(response, config);

    return response;
  } catch (error) {
    console.error("Error in chat API:", error);
    return new Response("Internal server error", { status: 500 });
  }
}
