# Todo App + AI Brief Generator — Implementation Plan

## Overview

Single Next.js page (`/`) with two sections: a todo CRUD panel and an AI brief generator. Minimal shadcn/ui styling. OpenRouter API key lives server-side in a route handler. Uses AI SDK's `generateObject` with Zod for structured brief generation. React Flow renders the data model entities/relationships as a graph.

---

## Dependencies

```bash
npx shadcn@latest init
npm install lucide-react ai @ai-sdk/openai-compatible @xyflow/react zod
```

---

## Zod Schema (for AI structured output)

```ts
import { z } from "zod";

const entitySchema = z.object({
  name: z.string(),
  attributes: z.array(z.object({
    name: z.string(),
    type: z.string(),
  })),
});

const relationshipSchema = z.object({
  from: z.string(),
  to: z.string(),
  label: z.string(),
});

export const briefSchema = z.object({
  summary: z.string(),
  targetUsers: z.array(z.string()),
  coreFeatures: z.array(z.string()),
  techStack: z.array(z.string()),
  pages: z.array(z.string()),
  dataModel: z.object({
    entities: z.array(entitySchema),
    relationships: z.array(relationshipSchema),
  }),
  buildPhases: z.array(z.string()),
  risks: z.array(z.string()),
  starterPrompt: z.string(),
});
```

---

## Files to create

| File | Purpose |
|------|---------|
| `src/types/todo.ts` | `Todo` type (id, title, completed, createdAt) |
| `src/lib/storage.ts` | Generic localStorage get/set helpers |
| `src/hooks/useTodos.ts` | CRUD + filter + localStorage sync |
| `src/components/todo/TodoForm.tsx` | Input + add button, Enter to submit |
| `src/components/todo/TodoItem.tsx` | Checkbox, inline-editable title, delete |
| `src/components/todo/TodoList.tsx` | Maps filteredTodos to TodoItem |
| `src/components/todo/FilterBar.tsx` | All / Active / Completed pills |
| `src/app/api/generate-brief/route.ts` | POST handler, calls OpenRouter via `generateObject` |
| `src/hooks/useBrief.ts` | Hook wrapping the API call |
| `src/components/brief/IdeaInput.tsx` | Textarea + Generate button |
| `src/components/brief/BriefDisplay.tsx` | Editable cards for each brief section |
| `src/components/brief/DataModelGraph.tsx` | React Flow canvas, custom EntityNode |
| `.env.local` | `OPENROUTER_API_KEY=` |

## Files to modify

| File | Change |
|------|--------|
| `src/app/globals.css` | Updated with shadcn-generated theme tokens |
| `src/app/layout.tsx` | Update metadata, system font stack |
| `src/app/page.tsx` | Two-panel layout: todos left, brief right |

---

## Implementation order (sequential)

### 1. Init shadcn + install deps
- `npx shadcn@latest init`
- `npm install lucide-react ai @ai-sdk/openai-compatible @xyflow/react zod`
- Install shadcn components as needed: button, input, card, checkbox, textarea

### 2. Types + storage + useTodos hook
- `src/types/todo.ts`
- `src/lib/storage.ts`
- `src/hooks/useTodos.ts`

### 3. Todo components
- `TodoForm.tsx`
- `TodoItem.tsx`
- `TodoList.tsx`
- `FilterBar.tsx`

### 4. Layout + page skeleton
- Update `layout.tsx`
- Create two-panel page layout in `page.tsx`

### 5. API route (OpenRouter + generateObject)
- Create the Zod schema
- `src/app/api/generate-brief/route.ts`

### 6. Brief hook + UI components
- `useBrief.ts`
- `IdeaInput.tsx`
- `BriefDisplay.tsx`

### 7. DataModelGraph (React Flow)
- Custom `EntityNode` component (header + attribute list)
- Parse entities into nodes, relationships into edges
- Fallback message if empty

### 8. Verification
```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Page layout

```
┌────────────────────────────────────┐
│           Header                    │
│   Smart Todo App   [🌙 toggle]     │
├────────────────┬───────────────────┤
│                │                   │
│   Todo List    │  AI Brief Gen     │
│                │                   │
│  [add todo]    │  [app idea input] │
│  All│Active│Done│  [Generate →]    │
│  ┌ item 1 ──┐ │  ┌ Brief ──────┐  │
│  │☐ title ✏️🗑│ │  │ summary     │  │
│  └──────────┘ │  │ target users │  │
│  ┌ item 2 ──┐ │  │ features     │  │
│  │☑ title ✏️🗑│ │  │ tech stack  │  │
│  └──────────┘ │  │ pages        │  │
│               │  │ data model   │  │
│               │  │ [graph]      │  │
│               │  │ phases       │  │
│               │  │ risks        │  │
│               │  │ prompt       │  │
│               │  └──────────────┘  │
└────────────────┴───────────────────┘
```

Stacked vertically on mobile, side-by-side grid on `lg+`.

---

## Notes

- All sections in the brief are user-editable (each rendered as a textarea/input with live state)
- React Flow graph parses `dataModel.entities[]` into custom nodes and `dataModel.relationships[]` into labeled edges
- Handle loading, error, and empty states in the brief generator
- No auth, no database, no payments — localStorage only
- Clean up create-next-app scaffold boilerplate from `page.tsx`
