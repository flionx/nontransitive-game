# Nontransitive game

A one-player game in the spirit of Rock Paper Scissors with any odd number of moves (3 or more).
You can rename, add, remove and reorder moves in the settings.
Moves stand in a circle, and the order defines who beats who: each move beats the next (n - 1) / 2 moves and loses to the previous ones.
The computer proves it plays fair using HMAC. A help bot answers questions about the rules.

**Live demo:** https://nontransitive-game.vercel.app/

## Features

- Default moves: Rock, Scissors, Paper.
- Settings dialog: add (randomly generated names), remove, rename, reorder with drag and drop.
- Fair play check: the HMAC of the computer's move is shown before you choose.
  After the round the key is revealed and you can verify it yourself.
- Rules dialog: pick a move to see what it beats and what beats it.
- Ask AI: a chat assistant with streaming answers.

## How to verify fairness

Before your choice the game shows `HMAC-SHA256(key, computerMove)`.
After the round it reveals the key. Calculate HMAC-SHA256 of the computer's move name with the key (as plain text, not hex) in any online tool and compare the result.

## Stack

| Area          | Tools                     |
| ------------- | ------------------------- |
| Framework     | Next.js 16, React 19      |
| Language      | TypeScript                |
| Styling       | Tailwind CSS 4, shadcn/ui |
| Drag and drop | dnd-kit                   |
| Forms         | React Hook Form + Zod     |
| State         | Zustand                   |
| AI SDK        | @google/genai             |

## Getting started

### Prerequisites

Node.js 22+, pnpm (version pinned in `package.json` via `packageManager`)

### Installation

```bash
git clone https://github.com/flionx/nontransitive-game.git
cd nontransitive-game
pnpm install
cp .env.example .env.local
pnpm dev
```

### Environment variables

| Variable         | Description                              |
| ---------------- | ---------------------------------------- |
| `GEMINI_API_KEY` | API key from Google AI Studio            |
| `GEMINI_MODEL`   | Model id, for example `gemini-3.6-flash` |

### Scripts

| Command             | Description              |
| ------------------- | ------------------------ |
| `pnpm dev`          | Start the dev server     |
| `pnpm build`        | Production build         |
| `pnpm start`        | Run the production build |
| `pnpm format:check` | Check formatting         |
| `pnpm test`         | Run tests                |

## Architecture

The code follows a [Feature-Sliced Design](https://feature-sliced.design) layout. `src/app` holds only Next.js routes.

```
src/
  app/        Next.js routes + FSD app layer
  widgets/    game-board
  features/   edit-moves, help-chat, play-round, show-rules
  entities/   move
  shared/     ui kit, lib
```

## License

This project is licensed under the [MIT License](./LICENSE).
