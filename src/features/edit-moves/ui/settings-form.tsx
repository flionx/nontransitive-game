"use client";

import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMovesStore } from "@/entities/move";
import { settingsSchema, type SettingsValues } from "../model/schema";
import { MoveRow } from "./move-row";
import { Button } from "@/shared/ui/button";
import { generateName } from "@/shared/lib/generateName";

export function SettingsForm({ onSave }: { onSave: () => void }) {
  const { moves, setMoves } = useMovesStore();

  const { control, register, handleSubmit } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { moves: moves.map(({ id, title }) => ({ moveId: id, title })) }
  });

  const { fields, append, remove } = useFieldArray({ control, name: "moves" });
  const values = useWatch({ control, name: "moves" });
  const check = settingsSchema.safeParse({ moves: values });

  const addMove = () =>
    append({
      moveId: crypto.randomUUID(),
      title: generateName(values.map((move) => move.title))
    });

  const submit = handleSubmit((data) => {
    setMoves(data.moves.map(({ moveId, title }) => ({ id: moveId, title })));
    onSave();
  });

  return (
    <form onSubmit={submit} className="space-y-4">
      <ul className="max-h-[50dvh] space-y-2 overflow-y-auto p-1">
        {fields.map((field, index) => (
          <MoveRow
            key={field.id}
            inputProps={register(`moves.${index}.title`)}
            onRemove={() => remove(index)}
          />
        ))}
      </ul>

      <p className="text-destructive min-h-5 text-sm">{check.error?.issues[0].message}</p>

      <div className="flex justify-between">
        <Button type="button" variant="secondary" onClick={addMove}>
          Add move
        </Button>
        <Button type="submit" disabled={!check.success}>
          Save
        </Button>
      </div>
    </form>
  );
}
