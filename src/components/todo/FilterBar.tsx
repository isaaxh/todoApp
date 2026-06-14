"use client";

import { Button } from "@/components/ui/button";
import type { Filter } from "@/hooks/useTodos";

interface FilterBarProps {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  counts: { all: number; active: number; completed: number };
}

export function FilterBar({ filter, onFilterChange, counts }: FilterBarProps) {
  const filters: Filter[] = ["all", "active", "completed"];

  return (
    <div className="flex gap-1">
      {filters.map((f) => (
        <Button
          key={f}
          variant={filter === f ? "default" : "ghost"}
          size="sm"
          onClick={() => onFilterChange(f)}
          className="capitalize"
        >
          {f} ({counts[f]})
        </Button>
      ))}
    </div>
  );
}
