import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useTodos } from "@/hooks/useTodos";

let uuidCounter = 0;

beforeEach(() => {
  uuidCounter = 0;
  vi.spyOn(crypto, "randomUUID").mockImplementation(() => `test-id-${++uuidCounter}`);
  localStorage.clear();
});

describe("Add todo", () => {
  it("adds a todo with required fields", () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo("Buy milk");
    });

    expect(result.current.allTodos).toHaveLength(1);
    expect(result.current.allTodos[0].title).toBe("Buy milk");
    expect(result.current.allTodos[0].completed).toBe(false);
    expect(result.current.allTodos[0].priority).toBe("medium");
    expect(result.current.allTodos[0].tags).toEqual([]);
    expect(result.current.allTodos[0].notes).toBeUndefined();
  });

  it("adds a todo with all optional fields", () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo("Grocery run", "2026-12-25", "high", ["urgent", "shopping"], "Need eggs");
    });

    expect(result.current.allTodos).toHaveLength(1);
    expect(result.current.allTodos[0].title).toBe("Grocery run");
    expect(result.current.allTodos[0].dueDate).toBe("2026-12-25");
    expect(result.current.allTodos[0].priority).toBe("high");
    expect(result.current.allTodos[0].tags).toEqual(["urgent", "shopping"]);
    expect(result.current.allTodos[0].notes).toBe("Need eggs");
  });

  it("does not add a todo with an empty title", () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo("   ");
    });

    expect(result.current.allTodos).toHaveLength(0);
  });
});

describe("Edit todo", () => {
  it("updates the title", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Old title"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.updateTitle(id, "New title"); });

    expect(result.current.allTodos[0].title).toBe("New title");
  });

  it("updates the due date", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Task"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.updateDueDate(id, "2026-07-04"); });

    expect(result.current.allTodos[0].dueDate).toBe("2026-07-04");
  });

  it("updates the priority", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Task"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.updatePriority(id, "high"); });

    expect(result.current.allTodos[0].priority).toBe("high");
  });

  it("updates tags", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Task"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.updateTags(id, ["work", "dev"]); });

    expect(result.current.allTodos[0].tags).toEqual(["work", "dev"]);
  });

  it("updates notes", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Task"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.updateNotes(id, "Some notes"); });

    expect(result.current.allTodos[0].notes).toBe("Some notes");
  });
});

describe("Delete todo", () => {
  it("removes the todo", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("To delete"); });
    expect(result.current.allTodos).toHaveLength(1);
    const id = result.current.allTodos[0].id;

    act(() => { result.current.deleteTodo(id); });

    expect(result.current.allTodos).toHaveLength(0);
  });

  it("stores the last deleted todo for undo", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Recoverable"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.deleteTodo(id); });

    expect(result.current.lastDeleted).not.toBeNull();
    expect(result.current.lastDeleted!.title).toBe("Recoverable");
  });

  it("restores the deleted todo on undo", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Restore me"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.deleteTodo(id); });
    expect(result.current.allTodos).toHaveLength(0);

    act(() => { result.current.undoDelete(); });

    expect(result.current.allTodos).toHaveLength(1);
    expect(result.current.allTodos[0].title).toBe("Restore me");
    expect(result.current.lastDeleted).toBeNull();
  });

  it("clears lastDeleted after calling clearLastDeleted", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Gone"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.deleteTodo(id); });
    expect(result.current.lastDeleted).not.toBeNull();

    act(() => { result.current.clearLastDeleted(); });

    expect(result.current.lastDeleted).toBeNull();
  });
});

describe("Complete todo", () => {
  it("toggles completion", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Task"); });
    const id = result.current.allTodos[0].id;
    expect(result.current.allTodos[0].completed).toBe(false);

    act(() => { result.current.toggleTodo(id); });
    expect(result.current.allTodos[0].completed).toBe(true);

    act(() => { result.current.toggleTodo(id); });
    expect(result.current.allTodos[0].completed).toBe(false);
  });
});

describe("Filtering", () => {
  it("shows all todos by default", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("One"); });
    act(() => { result.current.addTodo("Two"); });

    expect(result.current.todos).toHaveLength(2);
  });

  it("filters active todos", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("One"); });
    act(() => { result.current.addTodo("Two"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.toggleTodo(id); });
    act(() => { result.current.setFilter("active"); });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe("Two");
  });

  it("filters completed todos", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("One"); });
    act(() => { result.current.addTodo("Two"); });
    const id = result.current.allTodos[0].id;

    act(() => { result.current.toggleTodo(id); });
    act(() => { result.current.setFilter("completed"); });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe("One");
  });

  it("filters by tag", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Work", null, "medium", ["work"]); });
    act(() => { result.current.addTodo("Personal", null, "medium", ["personal"]); });

    act(() => { result.current.setTagFilter("work"); });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe("Work");
  });

  it("filters by priority", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Low task", null, "low"); });
    act(() => { result.current.addTodo("High task", null, "high"); });
    act(() => { result.current.addTodo("Medium task", null, "medium"); });

    act(() => { result.current.setPriorityFilter("high"); });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe("High task");
  });

  it("sorts all tab by createdAt descending", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useTodos());

    vi.setSystemTime(1000);
    act(() => { result.current.addTodo("First"); });
    vi.setSystemTime(2000);
    act(() => { result.current.addTodo("Second"); });
    vi.setSystemTime(3000);
    act(() => { result.current.addTodo("Third"); });

    expect(result.current.todos).toHaveLength(3);
    expect(result.current.todos[0].title).toBe("Third");
    expect(result.current.todos[1].title).toBe("Second");
    expect(result.current.todos[2].title).toBe("First");

    vi.useRealTimers();
  });

  it("filters by search query matching title", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Buy groceries"); });
    act(() => { result.current.addTodo("Walk the dog"); });

    act(() => { result.current.setSearchQuery("groceries"); });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe("Buy groceries");
  });

  it("filters by search query matching tag", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Task A", null, "medium", ["urgent"]); });
    act(() => { result.current.addTodo("Task B", null, "medium", ["chill"]); });

    act(() => { result.current.setSearchQuery("urgent"); });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe("Task A");
  });

  it("search query is case insensitive", () => {
    const { result } = renderHook(() => useTodos());

    act(() => { result.current.addTodo("Buy Milk"); });

    act(() => { result.current.setSearchQuery("milk"); });

    expect(result.current.todos).toHaveLength(1);
  });
});
