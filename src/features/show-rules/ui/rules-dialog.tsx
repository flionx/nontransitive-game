import { cn } from "cn";
import { useState } from "react";
import { getRelations, useMovesStore } from "@/entities/move";
import { Button, buttonVariants } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/shared/ui/dialog";
import { BookOpen } from "lucide-react";

interface RelationProps {
  title: string;
  items: string[];
  className: string;
}

function Relation({ title, items, className }: RelationProps) {
  return (
    <section className="space-y-1">
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="flex flex-wrap gap-1">
        {items.map((item) => (
          <li
            key={item}
            className={cn("border-accent rounded-md border px-2 py-1 text-sm", className)}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function RulesContent() {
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
        <Relation title="Loses to:" items={beatenBy} className="text-lose" />
      </div>
    </div>
  );
}

export function RulesDialog() {
  return (
    <Dialog>
      <DialogTrigger className={buttonVariants({ variant: "secondary" })}>
        <BookOpen />
        Rules
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rules</DialogTitle>
          <DialogDescription>Pick a move to see what it beats and what beats it.</DialogDescription>
        </DialogHeader>
        <RulesContent />
      </DialogContent>
    </Dialog>
  );
}
