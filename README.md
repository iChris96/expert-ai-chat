# Experts AI App

A Next.js chat application that provides specialized AI expert assistants for different domains. Chat with domain-specific experts like chefs, fitness trainers, developers, and accountants, each with tailored system prompts and context-aware responses.

## Features

- **Multiple Expert Agents**: Choose from specialized experts (Chef, Fitness Trainer, Developer, Accountant)
- **Context-Aware Conversations**: Each expert uses personalized system prompts based on user context
- **Multi-Model Support**: Switch between different AI models (Google Gemini, OpenAI GPT-4o Mini)
- **User Settings**: Customize your profile (name, location, background) to personalize expert responses
- **Expert-Specific Preferences**: Configure expert-specific settings (e.g., diet type, cooking level for Chef)
- **Dark Mode**: Built-in theme toggle for light/dark mode
- **Responsive Design**: Mobile-friendly interface with collapsible sidebar
- **Real-time Streaming**: AI responses stream in real-time using Vercel AI SDK
- **Markdown Support**: Rich text rendering with markdown support in chat messages

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn/UI
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query
- **AI Integration**: Vercel AI SDK (Core & React hooks)
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (install with `npm install -g pnpm`)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd experts-ai-app
```

2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key
OPENAI_API_KEY=your_openai_api_key
```

4. Run the development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Experts

### 👨‍🍳 Chef

Culinary expert for meal prep, recipes, and cooking advice. Supports personalized preferences:

- Diet type
- Cooking level
- Equipment list
- Shopping preferences
- Time constraints
- Ingredient preferences

### 💪 Fitness Trainer

Certified fitness trainer for workout plans, nutrition advice, and motivation.

### 👨‍💻 Developer

Senior software developer for coding questions, best practices, and technical problem-solving. Supports preferred programming languages.

### 🤓 Accountant

Certified accountant (Mexico-focused) for financial advice, tax planning, and SAT (Mexican tax authority) guidance.

## Project Structure

```
experts-ai-app/
├── app/
│   ├── api/
│   │   └── chat/          # Chat API route (Edge runtime)
│   ├── chat/
│   │   └── [id]/          # Dynamic chat pages per expert
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── ui/                # Shadcn/UI components
│   ├── chat-interface.tsx # Main chat component
│   ├── expert-sidebar.tsx # Expert selection sidebar
│   ├── message-list.tsx   # Message display component
│   ├── settings-modal.tsx # User settings modal
│   └── mode-toggle.tsx    # Dark/light mode toggle
├── lib/
│   ├── experts.ts         # Expert definitions and prompts
│   ├── models.ts          # AI model configurations
│   ├── store/             # Zustand stores
│   └── utils/             # Utility functions
└── public/                # Static assets
```

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Configuration

### Expert Definitions

Expert definitions and system prompts are configured in `lib/experts.ts`. Each expert has:

- Basic info (id, name, role, avatar)
- System prompt function that uses user context
- Type-safe context interfaces

### AI Models

Available models are configured in `lib/models.ts`. Currently supported:

- Google Gemini 2.5 Flash
- OpenAI GPT-4o Mini

### User Context

User context is managed via Zustand store (`lib/store/user-context-store.ts`) and persists across sessions. Context includes:

- Name
- Location
- Background/User context
- Expert-specific preferences (stored per expert)

## Development Guidelines

- **Server Components First**: Default to Server Components, use `"use client"` only when necessary
- **Type Safety**: Strict TypeScript interfaces for all props and data models
- **Component Composition**: Small, composable components over monolithic files
- **Package Manager**: Always use `pnpm`, never `npm` or `yarn`

## License

Private project
