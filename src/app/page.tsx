"use client";

import { useState } from "react";
import { useTodos } from "@/hooks/useTodos";
import { TodoForm } from "@/components/todo/TodoForm";
import { TodoList } from "@/components/todo/TodoList";
import { FilterBar } from "@/components/todo/FilterBar";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UndoToast } from "@/components/ui/toast";
import { Search, X, ListFilter } from "lucide-react";

export default function Home() {
  const [showFilters, setShowFilters] = useState(false);
  const {
    todos,
    allTodos,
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
  } = useTodos();

  return (
    <div className="flex flex-col flex-1 planner-bg min-h-screen">
      <header className="border-b border-border/40 bg-background/30 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg command-strip flex items-center justify-center shadow-sm">
            <span className="font-display font-bold text-sm">T</span>
          </div>
          <h1 className="font-display text-xl font-semibold tracking-tight flex-1">Task Board</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 w-full p-4 lg:p-8">
        <div className="max-w-xl mx-auto">
          <div className="paper-card p-5 lg:p-6 space-y-5 animate-in fade-in slide-in-from-bottom-3 duration-500 fill-mode-both">
            <div className="flex items-center gap-2">
              <div className="h-1 w-8 rounded-full command-strip" />
              <span className="micro-label text-muted-foreground">New task</span>
            </div>
            <TodoForm onAdd={addTodo} />

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Search by title or tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9"
              />
            </div>

            <div className="flex items-center gap-2">
              <FilterBar
                filter={filter}
                onFilterChange={setFilter}
                counts={{
                  all: allTodos.length,
                  active: allTodos.filter((t) => !t.completed).length,
                  completed: allTodos.filter((t) => t.completed).length,
                }}
              />

              {(allTags.length > 0 || priorityFilter || tagFilter) && (
                <div className="flex items-center gap-1.5 flex-1 justify-end">
                  {tagFilter && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-mono font-medium bg-primary/10 text-primary animate-in zoom-in-95 fade-in-0 duration-150">
                      {tagFilter}
                      <button type="button" onClick={() => setTagFilter(null)} className="hover:text-primary/80 transition-colors">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                  {priorityFilter && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-mono font-medium bg-primary/10 text-primary capitalize animate-in zoom-in-95 fade-in-0 duration-150">
                      {priorityFilter}
                      <button type="button" onClick={() => setPriorityFilter(null)} className="hover:text-primary/80 transition-colors">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                  <Button
                    variant={showFilters ? "default" : "ghost"}
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <ListFilter className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            {showFilters && (
              <div className="animate-in fade-in slide-in-from-top-1 duration-200 space-y-2">
                {allTags.length > 0 && (
                  <div className="flex gap-1.5 flex-wrap items-center">
                    {allTags.map((tag) => (
                      <Button
                        key={tag}
                        variant={tagFilter === tag ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTagFilter(tagFilter === tag ? null : tag)}
                        className="h-6 text-xs px-2"
                      >
                        {tag}
                      </Button>
                    ))}
                  </div>
                )}
                <div className="flex gap-1.5 flex-wrap items-center">
                  {(["low", "medium", "high"] as const).map((p) => (
                    <Button
                      key={p}
                      variant={priorityFilter === p ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPriorityFilter(priorityFilter === p ? null : p)}
                      className="h-6 text-xs px-2 capitalize"
                    >
                      {p}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-1 w-6 rounded-full bg-primary/40" />
                <span className="micro-label text-muted-foreground">
                  {filter === "all" ? "All tasks" : filter === "active" ? "Active" : "Completed"}
                  <span className="font-mono ml-1 text-foreground/60">{todos.length}</span>
                </span>
              </div>
              <TodoList
                todos={todos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdateTitle={updateTitle}
                onUpdateDueDate={updateDueDate}
                onUpdatePriority={updatePriority}
                onUpdateTags={updateTags}
                onUpdateNotes={updateNotes}
              />
            </div>
          </div>
        </div>
      </main>

      {lastDeleted && (
        <UndoToast
          message={`"${lastDeleted.title}" deleted`}
          onUndo={undoDelete}
          onDismiss={clearLastDeleted}
        />
      )}
    </div>
  );
}
