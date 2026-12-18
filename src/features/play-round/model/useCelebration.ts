import { type MoveResult } from "@/entities/move";
import { useEffect } from "react";

export function useCelebration(roundKey: string | undefined, moveResult: MoveResult | undefined) {
  useEffect(() => {
    if (moveResult !== "win") return;
    const timer = setTimeout(async () => {
      const { default: confetti } = await import("canvas-confetti");
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#fff4d6", "#4fd08a", "#7d96ff"],
        disableForReducedMotion: true
      });
    }, 600);

    return () => clearTimeout(timer);
  }, [roundKey, moveResult]);
}
