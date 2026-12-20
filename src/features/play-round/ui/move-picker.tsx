"use client";

import { useState } from "react";
import { Input } from "@/shared/ui/input";
import { type Move } from "@/entities/move";

const SEARCH_THRESHOLD = 9;

type Props = { moves: Move[]; disabled: boolean; onPick: (index: number) => void };

export function MovePicker({ moves, disabled, onPick }: Props) {
  const [query, setQuery] = useState("");

  const needle = query.trim().toLowerCase();
  const visible = moves
    .map((move, index) => ({ move, index }))
    .filter(({ move }) => move.title.toLowerCase().includes(needle));

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-4">
      <p className="text-lg">Choose your move</p>

      {moves.length > SEARCH_THRESHOLD && (
        <Input
          className="max-w-xs"
          placeholder="Find a move"
          aria-label="Find a move"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      )}

      <div className="flex max-h-[40dvh] flex-wrap justify-center gap-3 overflow-y-auto p-1">
        {visible.map(({ move, index }) => (
          <button
            key={move.id}
            type="button"
            disabled={disabled}
            className="btn cursor-pointer px-4 py-2"
            onClick={() => onPick(index)}
          >
            {move.title}
          </button>
        ))}
        {visible.length === 0 && <p className="text-muted-foreground">Nothing found</p>}
      </div>
    </div>
  );
}
