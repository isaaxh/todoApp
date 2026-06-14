"use client";

import { useTodos } from "@/hooks/useTodos";
import { TodoForm } from "@/components/todo/TodoForm";
import { TodoList } from "@/components/todo/TodoList";
import { FilterBar } from "@/components/todo/FilterBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ListTodo, X } from "lucide-react";

export default function Home() {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    tagFilter,
    setTagFilter,
    allTags,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTitle,
    updateDueDate,
    updatePriority,
    updateTags,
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
              {allTags.length > 0 && (
                <div className="flex gap-1.5 flex-wrap items-center">
                  <span className="text-xs text-muted-foreground">Tags:</span>
                  {allTags.map((tag) => (
                    <Button
                      key={tag}
                      variant={tagFilter === tag ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTagFilter(tagFilter === tag ? null : tag)}
                      className="h-6 text-xs px-2"
                    >
                      {tag}
                      {tagFilter === tag && (
                        <X className="h-3 w-3 ml-1" onClick={(e) => { e.stopPropagation(); setTagFilter(null); }} />
                      )}
                    </Button>
                  ))}
                </div>
              )}
              <TodoList
                todos={todos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdateTitle={updateTitle}
                onUpdateDueDate={updateDueDate}
                onUpdatePriority={updatePriority}
                onUpdateTags={updateTags}
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
