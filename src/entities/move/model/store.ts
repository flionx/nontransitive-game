import { create } from "zustand";
import { Move } from "./types";
import { DEFAULT_MOVES } from "./defaults";

interface MovesState {
  moves: Move[];
  setMoves: (moves: Move[]) => void;
}
export const useMovesStore = create<MovesState>((set) => ({
  moves: DEFAULT_MOVES,
  setMoves: (moves) => set({ moves })
}));
