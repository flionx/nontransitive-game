import { type Move } from "../model/types";
import { getMoveResult } from "./get-move-result";

export function getRelations(moves: Move[], index: number) {
  const beats: string[] = [];
  const beatenBy: string[] = [];

  moves.forEach((move, other) => {
    const result = getMoveResult(index, other, moves.length);
    if (result === "win") beats.push(move.title);
    if (result === "lose") beatenBy.push(move.title);
  });

  return { beats, beatenBy };
}
