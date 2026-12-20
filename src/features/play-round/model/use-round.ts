"use client";

import { useEffect, useState } from "react";
import { getMoveResult, Move } from "@/entities/move";
import { generateKey, hmacSha256 } from "@/shared/lib/hmac";
import { randomInt } from "@/shared/lib/random-int";

interface Round {
  key: string;
  moves: Move[];
  playerIndex: number | null;
  computerIndex: number;
  hmac: string;
}

async function createRound(moves: Move[]): Promise<Round> {
  const key = generateKey();
  const computerIndex = randomInt(moves.length);
  const hmac = await hmacSha256(key, moves[computerIndex].title);

  return { key, moves, playerIndex: null, computerIndex, hmac };
}

export function useRound(moves: Move[]) {
  const [round, setRound] = useState<Round | null>(null);
  const [roundNumber, setRoundNumber] = useState(0);

  useEffect(() => {
    let closed = false;
    createRound(moves).then((next) => {
      if (!closed) setRound(next);
    });
    return () => {
      closed = true;
    };
  }, [moves, roundNumber]);

  const currentRound = round?.moves === moves ? round : null;
  const playerIndex = currentRound?.playerIndex ?? null;

  const result =
    currentRound && playerIndex !== null
      ? {
          key: currentRound.key,
          playerMove: moves[playerIndex],
          computerMove: moves[currentRound.computerIndex],
          moveResult: getMoveResult(playerIndex, currentRound.computerIndex, moves.length)
        }
      : null;

  const play = (index: number) =>
    setRound((prev) =>
      prev && prev.playerIndex === null ? { ...prev, playerIndex: index } : prev
    );

  const playAgain = () => {
    setRound(null);
    setRoundNumber((v) => v + 1);
  };

  return { result, play, playAgain, hmac: currentRound?.hmac ?? null };
}
