"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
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
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<Priority | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [lastDeleted, setLastDeleted] = useState<Todo | null>(null);
  const undoTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Syncing external store (localStorage) after hydration — intentional
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({
      todos: getFromStorage<Todo[]>("todos", []).map((t) => ({
        ...t,
        priority: t.priority ?? "medium",
        tags: t.tags ?? [],
      })),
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
    (title: string, dueDate?: string | null, priority?: Priority, tags?: string[], notes?: string) => {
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
            tags: tags ?? [],
            notes: notes || undefined,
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
    const deleted = todos.find((t) => t.id === id);
    if (deleted) {
      if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
      undoTimeoutRef.current = setTimeout(() => setLastDeleted(null), 5000);
      setLastDeleted(deleted);
    }
    setState((prev) => ({
      ...prev,
      todos: prev.todos.filter((t) => t.id !== id),
    }));
  }, [todos]);

  const undoDelete = useCallback(() => {
    if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
    if (lastDeleted) {
      setState((s) => ({
        ...s,
        todos: [...s.todos, { ...lastDeleted, id: crypto.randomUUID() }],
      }));
    }
    setLastDeleted(null);
  }, [lastDeleted]);

  const clearLastDeleted = useCallback(() => {
    if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
    undoTimeoutRef.current = null;
    setLastDeleted(null);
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

  const updateTags = useCallback((id: string, tags: string[]) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.map((t) =>
        t.id === id ? { ...t, tags } : t,
      ),
    }));
  }, []);

  const updateNotes = useCallback((id: string, notes: string) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.map((t) =>
        t.id === id ? { ...t, notes: notes || undefined } : t,
      ),
    }));
  }, []);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    todos.forEach((t) => t.tags.forEach((tag) => tagSet.add(tag)));
    return [...tagSet].sort();
  }, [todos]);

  const filteredTodos = useMemo(() => {
    let list = todos;

    if (tagFilter) {
      list = list.filter((t) => t.tags.includes(tagFilter));
    }

    if (priorityFilter) {
      list = list.filter((t) => t.priority === priorityFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q)),
      );
    }

    const sortByCreatedAt = (input: Todo[]) =>
      [...input].sort((a, b) => {
        if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
        return b.createdAt - a.createdAt;
      });

    const sortByPriority = (input: Todo[]) =>
      [...input].sort((a, b) => {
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
        return sortByPriority(list.filter((t) => !t.completed));
      case "completed":
        return list.filter((t) => t.completed);
      default:
        return sortByCreatedAt(list);
    }
  }, [todos, filter, tagFilter, priorityFilter, searchQuery]);

  return {
    todos: filteredTodos,
    allTodos: todos,
    filter,
    setFilter,
    tagFilter,
    setTagFilter,
    priorityFilter,
    setPriorityFilter,
    allTags,
    searchQuery,
    setSearchQuery,
    addTodo,
    toggleTodo,
    lastDeleted,
    deleteTodo,
    undoDelete,
    clearLastDeleted,
    updateTitle,
    updateDueDate,
    updatePriority,
    updateTags,
    updateNotes,
  };
}
