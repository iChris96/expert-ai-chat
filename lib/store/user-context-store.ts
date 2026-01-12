import { create } from "zustand";
import { persist } from "zustand/middleware";
import { z } from "zod";
import { UserContext } from "@/lib/experts";
import { DEFAULT_MODEL } from "@/lib/models";

export const userContextSchema = z.object({
  NAME: z.string().optional(),
  LOCATION: z.string().optional(),
  USER_CONTEXT: z.string().optional(),
});

export type UserContextFormData = z.infer<typeof userContextSchema>;

interface UserContextStore {
  userContext: Partial<UserContext>;
  selectedModel: string;
  setUserContext: (context: Partial<UserContext>) => void;
  getUserContext: () => UserContext;
  setSelectedModel: (model: string) => void;
  getSelectedModel: () => string;
}

const defaultUserContext: UserContext = {
  NAME: "John Doe",
  LOCATION: "United States",
  USER_CONTEXT: "Hello world",
};

export const useUserContextStore = create<UserContextStore>()(
  persist(
    (set, get) => ({
      userContext: {},
      selectedModel: DEFAULT_MODEL,
      setUserContext: (context) => {
        set((state) => ({
          userContext: { ...state.userContext, ...context },
        }));
      },
      getUserContext: () => {
        const stored = get().userContext;
        return {
          NAME: stored.NAME ?? defaultUserContext.NAME,
          LOCATION: stored.LOCATION ?? defaultUserContext.LOCATION,
          USER_CONTEXT: stored.USER_CONTEXT ?? defaultUserContext.USER_CONTEXT,
        };
      },
      setSelectedModel: (model) => {
        set({ selectedModel: model });
      },
      getSelectedModel: () => {
        return get().selectedModel || DEFAULT_MODEL;
      },
    }),
    {
      name: "user-context-storage",
    }
  )
);
