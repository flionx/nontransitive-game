"use client";

import { type UseFormRegisterReturn } from "react-hook-form";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

interface MoveRowProps {
  id: string;
  beats: string[];
  inputProps: UseFormRegisterReturn;
  onRemove: () => void;
}

export function MoveRow({ id, beats, inputProps, onRemove }: MoveRowProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  return (
    <li ref={setNodeRef} style={{ transform: CSS.Translate.toString(transform), transition }}>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="text-muted-foreground cursor-grab touch-none"
          {...attributes}
          {...listeners}
        >
          <GripVertical />
        </button>
        <Input {...inputProps} />
        <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
          <Trash />
        </Button>
      </div>
      <div className="hidden group-data-[show-rules=true]:block">
        {beats.length > 0 && (
          <p className="text-muted-foreground truncate pl-8 text-xs text-wrap">
            Beats: {beats.join(", ")}
          </p>
        )}
      </div>
    </li>
  );
}
