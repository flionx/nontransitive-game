"use client";

import { cn } from "cn";
import { Repeat } from "lucide-react";
import { useMovesStore, MoveCard, type MoveResult } from "@/entities/move";
import { useCelebration, useRound, VerifyDialog } from "@/features/play-round";
import { SettingsDialog } from "@/features/edit-moves";
import { MovePicker } from "@/features/play-round";
import { RulesDialog } from "@/features/show-rules";
import { HelpChat } from "@/features/help-chat";

const RESULT = {
  win: { text: "You win!", color: "text-win" },
  lose: { text: "You lose", color: "text-destructive" },
  draw: { text: "Draw", color: "text-foreground" }
};

const OPPOSITE: Record<MoveResult, MoveResult> = { win: "lose", lose: "win", draw: "draw" };

export function GameBoard() {
  const moves = useMovesStore((state) => state.moves);
  const { result, play, playAgain, hmac } = useRound(moves);
  useCelebration(result?.key, result?.moveResult);

  return (
    <div className="flex min-h-dvh flex-col p-4 sm:p-6">
      <header className="flex flex-wrap items-center justify-between gap-2 lg:justify-around">
        <h1 className="font-display text-xl font-bold text-nowrap sm:text-2xl">
          Nontransitive game
        </h1>
        <div className="flex gap-2">
          <RulesDialog />
          <SettingsDialog />
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-8">
        <section className="flex items-center gap-3 sm:gap-6">
          <MoveCard
            label="You"
            title={result?.playerMove.title ?? null}
            state={result?.moveResult ?? null}
          />
          <span className="font-display text-muted-foreground text-xl">VS</span>
          <MoveCard
            label="Computer"
            title={result?.computerMove.title ?? null}
            state={result ? OPPOSITE[result.moveResult] : null}
            delayed
          />
        </section>

        <section className="flex min-h-35 flex-col items-center justify-center gap-4">
          {result === null ? (
            <MovePicker moves={moves} disabled={!hmac} onPick={play} />
          ) : (
            <>
              <p
                className={cn(
                  "animate-pop font-display text-3xl font-bold sm:text-4xl",
                  RESULT[result.moveResult].color
                )}
              >
                {RESULT[result.moveResult].text}
              </p>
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
                <button
                  type="button"
                  onClick={playAgain}
                  className="btn relative -top-0.5 flex cursor-pointer items-center gap-2 px-5 py-2"
                >
                  Play again
                  <Repeat className="size-4" />
                </button>
              </div>
            </>
          )}
        </section>
        <HelpChat />
      </main>
      <footer>
        <p className="text-muted-foreground text-center text-xs break-all md:text-sm">
          <b>HMAC:</b> {hmac ?? ""}
        </p>
      </footer>
    </div>
  );
}
