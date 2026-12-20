"use client";

import { useState } from "react";
import { getRelations, useMovesStore } from "@/entities/move";
import { RulesRelation as Relation } from "./rules-relation";
import { Button } from "@/shared/ui/button";

export function RulesContent() {
  const moves = useMovesStore((state) => state.moves);
  const [selected, setSelected] = useState(0);
  const { beats, beatenBy } = getRelations(moves, selected);

  return (
    <div className="space-y-4">
      <div className="flex max-h-[25dvh] flex-wrap gap-2 overflow-y-auto p-1">
        {moves.map((move, index) => (
          <Button
            key={move.id}
            size="sm"
            variant={index === selected ? "default" : "secondary"}
            onClick={() => setSelected(index)}
          >
            {move.title}
          </Button>
        ))}
      </div>
      <div className="max-h-[35dvh] space-y-2 overflow-y-auto">
        <Relation title={`${moves[selected].title} beats:`} items={beats} className="text-win" />
        <Relation title="Loses to:" items={beatenBy} className="text-destructive" />
      </div>
    </div>
  );
}
