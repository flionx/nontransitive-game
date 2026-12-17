"use client";

import { useMovesStore } from "@/entities/move";
import { useRound } from "@/features/play-round";
import { Button } from "@/shared/ui/button";
import { cn } from "cn";

const RESULT = {
  win: { text: "You win!", color: "text-win" },
  lose: { text: "You lose", color: "text-lose" },
  draw: { text: "Draw", color: "text-foreground" }
};

export function GameBoard() {
  const moves = useMovesStore((state) => state.moves);
  const { result, play, playAgain, hmac } = useRound(moves);

  return (
    <main className="flex min-h-dvh flex-col p-6">
      <header className="text-center">
        <h1 className="mb-3 text-3xl font-bold">Nontransitive game</h1>
        <p className="text-muted-foreground text-xs break-all">
          <b>HMAC:</b> {hmac ?? ""}
        </p>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-8">
        <div className="flex min-h-32 flex-col items-center justify-center gap-4">
          {result ? (
            <>
              <p className={cn("text-4xl font-bold", RESULT[result.moveResult].color)}>
                {RESULT[result.moveResult].text}
              </p>
              <p className="text-lg">
                You: {result.playerMove.title} vs Computer: {result.computerMove.title}
              </p>
              <Button className="p-5" onClick={playAgain}>
                Play again
              </Button>
            </>
          ) : (
            <p className="text-lg">Choose your move</p>
          )}
        </div>

        {result === null && (
          <div className="flex max-w-3xl flex-wrap justify-center gap-4">
            {moves.map((moves, index) => (
              <Button
                key={moves.id}
                className="p-5"
                variant="outline"
                disabled={!hmac}
                onClick={() => play(index)}
              >
                {moves.title}
              </Button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
