"use client";

import { cn } from "cn";
import { useMovesStore } from "@/entities/move";
import { useRound, VerifyDialog } from "@/features/play-round";
import { SettingsDialog } from "@/features/edit-moves";
import { Button } from "@/shared/ui/button";
import { Repeat } from "lucide-react";

const RESULT = {
  win: { text: "You win!", color: "text-win" },
  lose: { text: "You lose", color: "text-lose" },
  draw: { text: "Draw", color: "text-foreground" }
};

export function GameBoard() {
  const moves = useMovesStore((state) => state.moves);
  const { result, play, playAgain, hmac } = useRound(moves);

  return (
    <div className="flex min-h-dvh flex-col p-6">
      <header className="flex flex-wrap items-center justify-between gap-2 lg:justify-around">
        <h1 className="text-3xl font-bold text-nowrap">Nontransitive game</h1>
        <SettingsDialog />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-8">
        <div className="flex min-h-32 flex-col items-center justify-center gap-4">
          {result === null ? (
            <>
              <p className="text-lg">Choose your move</p>
              <div className="flex max-w-3xl flex-wrap justify-center gap-4">
                {moves.map((move, index) => (
                  <Button
                    key={move.id}
                    className="p-5"
                    variant="outline"
                    disabled={!hmac}
                    onClick={() => play(index)}
                  >
                    {move.title}
                  </Button>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className={cn("text-4xl font-bold", RESULT[result.moveResult].color)}>
                {RESULT[result.moveResult].text}
              </p>
              <p className="text-lg">
                You: {result.playerMove.title} vs Computer: {result.computerMove.title}
              </p>
              <div className="flex items-center gap-3">
                <VerifyDialog
                  secretKey={result.key}
                  computerMove={result.computerMove.title}
                  hmac={hmac ?? ""}
                />
                <Button className="p-5" onClick={playAgain}>
                  Play again
                  <Repeat />
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
      <footer>
        <p className="text-muted-foreground text-center text-xs break-all md:text-sm">
          <b>HMAC:</b> {hmac ?? ""}
        </p>
      </footer>
    </div>
  );
}
