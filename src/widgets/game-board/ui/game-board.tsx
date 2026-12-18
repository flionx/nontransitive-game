"use client";

import { cn } from "cn";
import { Repeat, User } from "lucide-react";
import { useMovesStore } from "@/entities/move";
import { useRound, VerifyDialog } from "@/features/play-round";
import { SettingsDialog } from "@/features/edit-moves";
import { Button } from "@/shared/ui/button";
import { MovePicker } from "@/features/play-round";
import { RulesDialog } from "@/features/show-rules";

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
        <div className="flex gap-2">
          <RulesDialog />
          <SettingsDialog />
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-8">
        <div className="flex min-h-32 flex-col items-center justify-center gap-4">
          {result === null ? (
            <>
              <p className="text-lg">Choose your move</p>
              <MovePicker moves={moves} disabled={!hmac} onPick={play} />
            </>
          ) : (
            <>
              <p className={cn("text-4xl font-bold", RESULT[result.moveResult].color)}>
                {RESULT[result.moveResult].text}
              </p>
              <div className="flex items-center text-lg">
                <User className="mr-1" />
                <span>
                  {result.playerMove.title} vs {result.computerMove.title}
                </span>
              </div>
              {result.moveResult !== "draw" && (
                <p className="text-muted-foreground">
                  {result.moveResult === "win"
                    ? `${result.playerMove.title} beats ${result.computerMove.title}`
                    : `${result.computerMove.title} beats ${result.playerMove.title}`}
                </p>
              )}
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
