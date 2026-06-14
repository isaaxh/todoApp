"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Todo } from "@/types/todo";
import { getFromStorage, setToStorage } from "@/lib/storage";

export type Filter = "all" | "active" | "completed";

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

  const addTodo = useCallback((title: string) => {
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
        },
      ],
    }));
  }, []);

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

  const filteredTodos = useMemo(() => {
    const sorted = (list: Todo[]) =>
      [...list].sort((a, b) => Number(a.completed) - Number(b.completed));

    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed);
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
  };
}
