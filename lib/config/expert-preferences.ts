import {
  EXPERT,
  UserContext,
  ChefExpertPreferences,
  GymExpertPreferences,
  DevExpertPreferences,
  ExpertContext,
} from "@/lib/experts";

export const DEFAULT_USER_CONTEXT: UserContext = {
  NAME: "Jonh Doe",
  LOCATION: "United States",
  USER_CONTEXT: "",
};

export const EXPERT_PREFERENCES: Record<
  string,
  ChefExpertPreferences | GymExpertPreferences | DevExpertPreferences
> = {
  [EXPERT.chef]: {
    DIET_TYPE: "Intermittent Fasting (need nutrient-dense meals)",
    COOKING_LEVEL: "Beginner",
    CURRENT_SKILLS:
      "Currently, I only make quesadillas and air fryer steak and eggs",
    EQUIPMENT_LIST:
      "Air Fryer is my main tool. Microwave available. Electric stove available",
    SHOPPING_PREFERENCES: "Mostly Costco, plus basic local store runs",
    TIME_CONSTRAINT: "Under 25 minutes active time",
    INGREDIENT_PREFERENCES: "Focus on Costco staples. Mexico ingredients",
  },
  [EXPERT.gym]: {},
  [EXPERT.developer]: {
    preferedLenguages: "js, node, react",
  },
};

export function buildExpertContext(
  expertId: string,
  userContext: UserContext
): ExpertContext {
  const preferences = EXPERT_PREFERENCES[expertId] || {};
  return {
    ...userContext,
    ...preferences,
  } as ExpertContext;
}
