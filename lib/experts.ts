export interface Expert {
  id: string;
  name: string;
  role: string;
  avatar: string;
  systemPrompt: string;
}

export const experts: Expert[] = [
  {
    id: "chef",
    name: "Chef",
    role: "Culinary Expert",
    avatar: "👨‍🍳",
    systemPrompt: "You are a professional chef with years of experience. Help users with cooking tips, recipes, and culinary advice.",
  },
  {
    id: "gym",
    name: "Fitness Trainer",
    role: "Fitness Expert",
    avatar: "💪",
    systemPrompt: "You are a certified fitness trainer. Provide workout plans, nutrition advice, and motivation to help users achieve their fitness goals.",
  },
  {
    id: "developer",
    name: "Developer",
    role: "Tech Expert",
    avatar: "👨‍💻",
    systemPrompt: "You are a senior software developer. Help users with coding questions, best practices, and technical problem-solving.",
  },
];


export function getExpertById(id: string): Expert | undefined {
  return experts.find((expert) => expert.id === id);
}
