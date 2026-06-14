"use client";

import { useTodos } from "@/hooks/useTodos";
import { TodoForm } from "@/components/todo/TodoForm";
import { TodoList } from "@/components/todo/TodoList";
import { FilterBar } from "@/components/todo/FilterBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ListTodo } from "lucide-react";

export default function Home() {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTitle,
    updateDueDate,
    updatePriority,
  } = useTodos();

  return (
    <div className="flex flex-col flex-1">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-2">
          <ListTodo className="h-5 w-5" />
          <h1 className="text-lg font-semibold">Smart Todo App</h1>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 lg:p-6">
        <div className="max-w-lg mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ListTodo className="h-4 w-4" />
                Todos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <TodoForm onAdd={addTodo} />
              <FilterBar
                filter={filter}
                onFilterChange={setFilter}
                counts={{
                  all: allTodos.length,
                  active: allTodos.filter((t) => !t.completed).length,
                  completed: allTodos.filter((t) => t.completed).length,
                }}
              />
              <TodoList
                todos={todos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdateTitle={updateTitle}
                onUpdateDueDate={updateDueDate}
                onUpdatePriority={updatePriority}
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
