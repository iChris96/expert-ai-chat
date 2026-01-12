# Project Description: Expert AI Chat App

## Objective

A minimalist web application where users can select a thematic "Expert" (persona) and chat with them in real-time using AI.

## Core Entities

1. **Experts** (defined in `lib/experts.ts`):

   - `id`: Unique identifier (e.g., 'chef', 'gym').
   - `name`: Display name.
   - `role`: Short description.
   - `avatar`: Emoji or image URL.
   - `systemPrompt`: The specific instructions that define the AI's personality.

2. **Chat**:
   - Standard chat interface (User message right, AI message left).
   - Streaming responses.

## User Flow (MVP)

1. **Home (`/`)**:
   - Displays a grid of Expert Cards using Shadcn UI.
   - Clicking a card navigates to `/chat/[expertId]`.
2. **Chat View (`/chat/[expertId]`)**:
   - Loads the selected expert's details.
   - Passes the `expertId` to the API to inject the correct system prompt.
   - Allows the user to converse with that specific persona.

## UI Requirements

- Clean, modern, minimalist aesthetic.
- Dark mode by default.
- Responsive design (mobile-friendly).
- Use Shadcn components: `Card`, `Button`, `Input`, `ScrollArea`, `Avatar`.

## Error managment

- In case of error from api calls, display an Alert component from shadcn.

## Definition of Done

- A task is not complent until all the Typescript types are verified.
- A ui task is not complet until mobile responsiveness is verified.
