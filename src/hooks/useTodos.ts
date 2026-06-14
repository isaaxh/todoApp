"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Todo, type Priority } from "@/types/todo";
import { getFromStorage, setToStorage } from "@/lib/storage";

export type Filter = "all" | "active" | "completed";

const PRIORITY_WEIGHT: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function useTodos() {
  const [state, setState] = useState<{ todos: Todo[]; loaded: boolean }>({
    todos: [],
    loaded: false,
  });
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    // Syncing external store (localStorage) after hydration — intentional
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({
      todos: getFromStorage<Todo[]>("todos", []),
      loaded: true,
    });
  }, []);

  const { todos, loaded } = state;

  useEffect(() => {
    if (loaded) {
      setToStorage("todos", todos);
    }
  }, [todos, loaded]);

  const addTodo = useCallback(
    (title: string, dueDate?: string | null, priority?: Priority) => {
      if (!title.trim()) return;
      setState((prev) => ({
        ...prev,
        todos: [
          ...prev.todos,
          {
            id: crypto.randomUUID(),
            title: title.trim(),
            completed: false,
            createdAt: Date.now(),
            dueDate: dueDate ?? null,
            priority: priority ?? "medium",
          },
        ],
      }));
    },
    [],
  );

  const toggleTodo = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    }));
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.filter((t) => t.id !== id),
    }));
  }, []);

  const updateTitle = useCallback((id: string, title: string) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.map((t) =>
        t.id === id ? { ...t, title: title.trim() || t.title } : t,
      ),
    }));
  }, []);

  const updateDueDate = useCallback((id: string, dueDate: string | null) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.map((t) =>
        t.id === id ? { ...t, dueDate } : t,
      ),
    }));
  }, []);

  const updatePriority = useCallback((id: string, priority: Priority) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.map((t) =>
        t.id === id ? { ...t, priority } : t,
      ),
    }));
  }, []);

  const filteredTodos = useMemo(() => {
    const sorted = (list: Todo[]) =>
      [...list].sort((a, b) => {
        if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
        const pw = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
        if (pw !== 0) return pw;
        if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
        if (a.dueDate) return -1;
        if (b.dueDate) return 1;
        return 0;
      });

    switch (filter) {
      case "active":
        return sorted(todos.filter((t) => !t.completed));
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return sorted(todos);
    }
  }, [todos, filter]);

  return {
    todos: filteredTodos,
    allTodos: todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTitle,
    updateDueDate,
    updatePriority,
  };
}
