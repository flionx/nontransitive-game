import { MoveResult } from "../model/types";

export function getMoveResult(player: number, computer: number, total: number): MoveResult {
  const distance = (computer - player + total) % total;
  if (distance === 0) return "draw";
  return distance <= (total - 1) / 2 ? "win" : "lose";
}
