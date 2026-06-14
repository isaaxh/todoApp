"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { RotateCcw, X } from "lucide-react";

interface UndoToastProps {
  message: string;
  onUndo: () => void;
  onDismiss: () => void;
}

export function UndoToast({ message, onUndo, onDismiss }: UndoToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(show);
  }, []);

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 paper-card px-4 py-3 shadow-lg transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <span className="text-sm">{message}</span>
      <Button variant="default" size="sm" onClick={onUndo} className="h-7 text-xs gap-1">
        <RotateCcw className="h-3 w-3" />
        Undo
      </Button>
      <button type="button" onClick={onDismiss} className="text-muted-foreground hover:text-foreground transition-colors">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
