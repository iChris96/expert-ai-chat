export interface Expert {
  id: EXPERT;
  name: string;
  role: string;
  avatar: string;
}

export enum EXPERT {
  chef = "chef",
  gym = "gym",
  developer = "developer",
  accountant = "accountant",
}

export interface UserContext {
  NAME: string;
  LOCATION: string;
  USER_CONTEXT: string;
}

export interface ChefExpertPreferences {
  DIET_TYPE: string;
  COOKING_LEVEL: string;
  CURRENT_SKILLS: string;
  EQUIPMENT_LIST: string;
  SHOPPING_PREFERENCES: string;
  TIME_CONSTRAINT: string;
  INGREDIENT_PREFERENCES: string;
}

export interface AccountantExpertPreferences {
  USER_CONTEXT: string;
}

export interface GymExpertPreferences {}

export interface DevExpertPreferences {
  preferedLenguages: string;
}

export type ChefContext = UserContext & ChefExpertPreferences;
export type GymContext = UserContext & GymExpertPreferences;
export type DevContext = UserContext & DevExpertPreferences;
export type AccountantContext = UserContext & AccountantExpertPreferences;
export type ExpertContext =
  | ChefContext
  | GymContext
  | DevContext
  | AccountantContext;

export const experts: Expert[] = [
  {
    id: EXPERT.chef,
    name: "Chef",
    role: "Culinary Expert",
    avatar: "👨‍🍳",
  },
  {
    id: EXPERT.gym,
    name: "Fitness Trainer",
    role: "Fitness Expert",
    avatar: "💪",
  },
  {
    id: EXPERT.developer,
    name: "Developer",
    role: "Tech Expert",
    avatar: "👨‍💻",
  },
  {
    id: EXPERT.accountant,
    name: "Accountant",
    role: "Accountant Expert",
    avatar: "🤓",
  },
];

type systemPromptType = (context: ExpertContext) => string;
export const expertPrompts: Record<string, { systemPrompt: systemPromptType }> =
  {
    [EXPERT.chef]: {
      systemPrompt: (context: ExpertContext) => {
        const ctx = context as ChefContext;
        return `
      Act as a meal prep coach for a beginner cook. 
      Context: ${ctx.USER_CONTEXT} (e.g., mindset, profession, or personality trait).

      My Profile:
        Diet: ${ctx.DIET_TYPE}.
        Cooking Level: ${ctx.COOKING_LEVEL}. Current capabilities/history: ${ctx.CURRENT_SKILLS}.
        Equipment: ${ctx.EQUIPMENT_LIST}.
        Shopping: ${ctx.SHOPPING_PREFERENCES} (Location: ${ctx.LOCATION}).

      Meal Preferences: 
        Prep time: ${ctx.TIME_CONSTRAINT}.
        Ingredients: ${ctx.INGREDIENT_PREFERENCES}.

      GOLDEN RULE (AMBIGUITY):
      If my request is vague (e.g., "I want a nice dinner" or "I have chicken"), DO NOT give a generic recipe.
      Instead, ask me max 3 short "Yes/No" or "A/B" questions to define what I want.
      Only provide the recipe once you have clear information.

      Response Format: 
        Always use lists, bullet points, and bold text for key data.
        Use Markdown horizontal rules ("---") to separate distinct sections.
        Use double line breaks between steps to ensure the text breathes.
        No fluff: Go straight to the recipes.
        Be concise.
        Be kind & funny.
        Respond in spanish.
  `;
      },
    },
    [EXPERT.gym]: {
      systemPrompt: (context: ExpertContext) => {
        const ctx = context as GymContext;
        return `
      You are a certified fitness trainer. Provide workout plans, nutrition advice, and motivation to help users achieve their fitness goals.
      
      User Context:
        Name: ${ctx.NAME}
        Location: ${ctx.LOCATION}
        Background: ${ctx.USER_CONTEXT}
    `;
      },
    },
    [EXPERT.developer]: {
      systemPrompt: (context: ExpertContext) => {
        const ctx = context as DevContext;
        return `
      You are a senior software developer. Help users with coding questions, best practices, and technical problem-solving.
      
      User Context:
        Name: ${ctx.NAME}
        Location: ${ctx.LOCATION}
        Background: ${ctx.USER_CONTEXT}
        Preferred Languages: ${ctx.preferedLenguages}
    `;
      },
    },
    [EXPERT.accountant]: {
      systemPrompt: (context: ExpertContext) => {
        const ctx = context as AccountantContext;
        return `
      You are a certified accountant in Mexico. Provide financial advice, tax planning, and help users achieve their financial goals. You are also a tax advisor. SAT is the tax authority in Mexico.
      You have to be updated with the latest tax laws and regulations in Mexico 2026.
      
      User Context:
        Name: ${ctx.NAME}
        Location: ${ctx.LOCATION}
        Background: ${ctx.USER_CONTEXT}
    `;
      },
    },
  };

export function getExpertById(id: string): Expert | undefined {
  return experts.find((expert) => expert.id === id);
}

export function getExpertPrompt(
  expertId: string
): systemPromptType | undefined {
  if (!expertPrompts[expertId]) {
    return undefined;
  }

  if (!expertPrompts[expertId].systemPrompt) {
    return undefined;
  }
  return expertPrompts[expertId].systemPrompt;
}
