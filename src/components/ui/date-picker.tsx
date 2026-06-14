"use client";

import { useState, useCallback } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function formatDisplay(date: Date): string {
  const showYear = date.getFullYear() !== new Date().getFullYear();
  return format(date, showYear ? "MMM d, yyyy" : "MMM d");
}

interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function DatePicker({ value, onChange, className }: DatePickerProps) {
  const [open, setOpen] = useState(false);

  const date = value ? new Date(value + "T00:00:00") : undefined;

  const handleSelect = useCallback(
    (selectedDate: Date | undefined) => {
      if (selectedDate) {
        const y = selectedDate.getFullYear();
        const m = String(selectedDate.getMonth() + 1).padStart(2, "0");
        const d = String(selectedDate.getDate()).padStart(2, "0");
        onChange(`${y}-${m}-${d}`);
      } else {
        onChange("");
      }
      setOpen(false);
    },
    [onChange],
  );

  return (
    <div className={className}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className="justify-start gap-1.5 px-2.5 font-normal w-full"
            />
          }
        >
          <CalendarIcon data-icon="inline-start" />
          <span
            className={date ? "text-foreground" : "text-muted-foreground font-mono text-xs"}
          >
            {date ? formatDisplay(date) : "Set date"}
          </span>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
