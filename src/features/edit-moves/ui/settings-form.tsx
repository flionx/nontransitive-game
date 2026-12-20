"use client";

import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import {
  restrictToParentElement,
  restrictToVerticalAxis,
  restrictToWindowEdges
} from "@dnd-kit/modifiers";
import { getMoveResult, useMovesStore } from "@/entities/move";
import { settingsSchema, type SettingsValues } from "../model/schema";
import { MoveRow } from "./move-row";
import { Button } from "@/shared/ui/button";
import { generateName } from "@/shared/lib/generate-name";
import { DEFAULT_MOVES } from "@/entities/move";

interface SettingsFormProps {
  onSave: () => void;
  showRules: boolean;
}
export function SettingsForm({ onSave, showRules }: SettingsFormProps) {
  const { moves, setMoves } = useMovesStore();

  const { control, register, handleSubmit, reset } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { moves: moves.map(({ id, title }) => ({ moveId: id, title })) }
  });

  const { fields, append, remove, move } = useFieldArray({ control, name: "moves" });
  const values = useWatch({ control, name: "moves" });
  const check = settingsSchema.safeParse({ moves: values });

  const addMove = () =>
    append({
      moveId: crypto.randomUUID(),
      title: generateName(values.map((move) => move.title))
    });

  const resetMoves = () =>
    reset({ moves: DEFAULT_MOVES.map(({ id, title }) => ({ moveId: id, title })) });

  const submit = handleSubmit((data) => {
    setMoves(data.moves.map(({ moveId, title }) => ({ id: moveId, title })));
    onSave();
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const reorder = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = fields.findIndex((field) => field.id === active.id);
    const to = fields.findIndex((field) => field.id === over.id);
    move(from, to);
  };

  const getBeats = (index: number) =>
    check.success
      ? values
          .filter((_, other) => getMoveResult(index, other, values.length) === "win")
          .map((item) => item.title)
      : [];

  return (
    <form onSubmit={submit} className="space-y-4">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={reorder}
        modifiers={[restrictToParentElement, restrictToVerticalAxis, restrictToWindowEdges]}
      >
        <SortableContext
          items={fields.map((field) => field.id)}
          strategy={verticalListSortingStrategy}
        >
          <ul
            className="scrollbar-thumb-accent group max-h-[50dvh] scrollbar-track-transparent space-y-2 overflow-y-auto p-1"
            data-show-rules={showRules}
          >
            {fields.map((field, index) => (
              <MoveRow
                key={field.id}
                id={field.id}
                beats={getBeats(index)}
                inputProps={register(`moves.${index}.title`)}
                onRemove={() => remove(index)}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
      <Button type="button" variant="secondary" onClick={addMove}>
        Add move
      </Button>

      <p className="text-destructive min-h-5 text-sm">{check.error?.issues[0].message}</p>

      <div className="flex justify-between">
        <Button type="button" variant="link" onClick={resetMoves}>
          Reset to classic rules
        </Button>
        <Button type="submit" disabled={!check.success}>
          Save
        </Button>
      </div>
    </form>
  );
}
