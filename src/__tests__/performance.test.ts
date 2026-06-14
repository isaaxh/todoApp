import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useTodos } from "@/hooks/useTodos";

function seedTodos(addTodo: ReturnType<typeof useTodos>["addTodo"], count: number) {
  const priorities = ["low", "medium", "high"] as const;
  const tags = ["work", "personal", "urgent", "chill", "dev", "design"];

  act(() => {
    for (let i = 0; i < count; i++) {
      addTodo(
        `Todo ${i} - ${Math.random().toString(36).slice(2, 8)}`,
        i % 3 === 0 ? "2026-12-25" : null,
        priorities[i % 3],
        i % 2 === 0 ? [tags[i % tags.length]] : [],
      );
    }
  });
}

beforeEach(() => {
  vi.spyOn(crypto, "randomUUID").mockImplementation(
    () => `id-${Math.random().toString(36).slice(2, 10)}`,
  );
  localStorage.clear();
});

describe("Performance benchmarks", () => {
  const SIZES = [1000, 5000, 10_000] as const;

  for (const size of SIZES) {
    describe(`${size.toLocaleString()} todos`, () => {
      it(`adds ${size.toLocaleString()} todos`, () => {
        const { result } = renderHook(() => useTodos());

        const start = performance.now();
        seedTodos(result.current.addTodo, size);
        const elapsed = performance.now() - start;

        expect(result.current.allTodos).toHaveLength(size);
        console.log(`  Add ${size.toLocaleString()}: ${elapsed.toFixed(1)}ms`);
      });

      it(`filters by "active" status`, () => {
        const { result } = renderHook(() => useTodos());
        seedTodos(result.current.addTodo, size);

        const start = performance.now();
        act(() => { result.current.setFilter("active"); });
        const elapsed = performance.now() - start;

        expect(result.current.todos.length).toBeLessThanOrEqual(size);
        console.log(`  Filter active ${size.toLocaleString()}: ${elapsed.toFixed(1)}ms`);
      });

      it(`searches by title`, () => {
        const { result } = renderHook(() => useTodos());
        seedTodos(result.current.addTodo, size);

        const start = performance.now();
        act(() => { result.current.setSearchQuery("Todo 1"); });
        const elapsed = performance.now() - start;

        expect(result.current.todos.length).toBeGreaterThan(0);
        console.log(`  Search ${size.toLocaleString()}: ${elapsed.toFixed(1)}ms`);
      });

      it(`toggles a todo`, () => {
        const { result } = renderHook(() => useTodos());
        seedTodos(result.current.addTodo, size);

        const id = result.current.allTodos[Math.floor(size / 2)].id;

        const start = performance.now();
        act(() => { result.current.toggleTodo(id); });
        const elapsed = performance.now() - start;

        expect(result.current.allTodos.find((t: { id: string }) => t.id === id)?.completed).toBe(true);
        console.log(`  Toggle ${size.toLocaleString()}: ${elapsed.toFixed(1)}ms`);
      });

      it(`deletes a todo`, () => {
        const { result } = renderHook(() => useTodos());
        seedTodos(result.current.addTodo, size);

        const id = result.current.allTodos[Math.floor(size / 2)].id;

        const start = performance.now();
        act(() => { result.current.deleteTodo(id); });
        const elapsed = performance.now() - start;

        expect(result.current.allTodos).toHaveLength(size - 1);
        console.log(`  Delete ${size.toLocaleString()}: ${elapsed.toFixed(1)}ms`);
      });
    });
  }
});
