import { create } from "zustand";
import { DEFAULT_MOVES } from "./defaults";
import { type Move } from "./types";

interface MovesState {
  moves: Move[];
  setMoves: (moves: Move[]) => void;
}
export const useMovesStore = create<MovesState>((set) => ({
  moves: DEFAULT_MOVES,
  setMoves: (moves) => set({ moves })
}));
