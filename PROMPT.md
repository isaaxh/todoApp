We’re building a lightweight simple todo app for this tutorial.

The app should let a user enter a rough app idea, then generate an editable project brief with:

- app summary
- target users
- core features
- recommended tech stack
- pages/routes
- possible data model
- build phases
- risks/edge cases
- final copyable starter prompt for a coding agent

Keep the scope small: no auth, no database, no payments. Use Next.js, Tailwind, and shadcn/ui. For now, plan the architecture, components, routes, data flow, and implementation steps. We will be using the AI SDK with OpenRouter for inteference.

For the data model, it would be cool if you could visualize the relationship between the different entities as well (perhaps reactflow or something).

# Smart Todo App

A simple but expandable Todo application designed to test AI coding assistants such as OpenCode.

---

# 1. Project Overview

We are building a modern Todo application that allows users to:

- Create tasks
- Edit tasks
- Complete tasks
- Delete tasks
- Filter tasks
- Persist data locally

The project should start simple and progressively grow in complexity.

---

## Storage

- Browser Local Storage

---

# 2. MVP Requirements

## Add Todo

User can create a new todo.

### Acceptance Criteria

- Input field exists
- Enter key creates todo
- Empty todos are not allowed

---

## Edit Todo

User can modify an existing todo.

### Acceptance Criteria

- Edit button exists
- Changes persist immediately

---

## Complete Todo

User can mark todo as completed.

### Acceptance Criteria

- Checkbox exists
- Completed state is visually different

---

## Delete Todo

User can remove a todo.

### Acceptance Criteria

- Delete button exists
- Todo disappears immediately

---

## Filter Todos

User can filter todos.

### Filters

- All
- Active
- Completed

### Acceptance Criteria

Filter updates list instantly.

---

## Persistence

Todos must survive page refreshes.

### Acceptance Criteria

- Save todos to localStorage
- Load todos on startup

---

# 3. Data Model

```ts
type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};
```

---

# 4. Suggested Folder Structure

```txt
src/
├── components/
│   ├── TodoForm.tsx
│   ├── TodoItem.tsx
│   ├── TodoList.tsx
│   └── FilterBar.tsx
│
├── hooks/
│   └── useTodos.ts
│
├── utils/
│   └── storage.ts
│
├── types/
│   └── todo.ts
│
├── App.tsx
│
└── main.tsx
```

---

# 5. User Stories

## Story 1

As a user, I want to add tasks so that I can remember things I need to do.

---

## Story 2

As a user, I want to mark tasks as completed so that I can track progress.

---

## Story 3

As a user, I want to edit tasks so that I can correct mistakes.

---

## Story 4

As a user, I want to delete tasks so that I can remove irrelevant items.

---

## Story 5

As a user, I want my tasks to remain after refreshing the page.

---

# 6. Future Features

## Due Dates

```ts
dueDate?: string;
```

Features:

- Set due date
- Sort by due date
- Highlight overdue tasks

---

## Priority

```ts
priority: "low" | "medium" | "high";
```

Features:

- Priority badges
- Sorting

---

## Tags

```ts
tags: string[];
```

Features:

- Multiple tags
- Filter by tag

---

## Notes

```ts
notes?: string;
```

Features:

- Long descriptions
- Markdown support

---

## Search

Features:

- Search by title
- Search by tags
- Real-time filtering

---

## Dark Mode

Features:

- Theme switch
- Persist theme preference

---

## Drag and Drop

Features:

- Reorder tasks
- Persist order

---

## Undo Delete

Features:

- Toast notification
- Restore recently deleted task

---

# 7. Advanced Data Model

```ts
type Todo = {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate?: string;
  tags: string[];
  notes?: string;
  createdAt: string;
};
```

---

# 8. Testing Requirements

## Unit Tests

Test:

- Add todo
- Edit todo
- Delete todo
- Complete todo
- Filtering

---

# 9. Performance Challenges

When the application contains:

- 1,000 todos
- 5,000 todos
- 10,000 todos

Investigate:

- Memoization
- Virtualized lists
- Efficient filtering

---

# 10. Definition of Done

The project is complete when:

- All MVP features work
- Data persists after refresh
- No TypeScript errors
- No ESLint errors
- Tests pass
- Responsive design works
- README is updated
- Build succeeds for production

---

Keep the scope small: no auth, no databases, no payments. Use Next.js, Tailwind, and shadcn/ui. For now, plan the architecture, components, routes, data flow, and implementation steps. Also suggest how we can later integrate AI for an AI powered feature.

```

```

<!-- # 12. AI Agent Tasks

Use OpenCode to perform the following tasks:

## Initial Generation

"Create the entire project from this specification."

---

## Refactoring

"Refactor state management into custom hooks."

---

## Feature Addition

"Add due dates."

---

## Feature Addition

"Add tags."

---

## Bug Finding

"Review the codebase and identify potential bugs."

---

## Architecture Review

"Review the project structure and suggest improvements."

---

## Test Generation

"Generate comprehensive unit tests."

---

## Performance Review

"Optimize rendering for 10,000 todos."

--- -->
