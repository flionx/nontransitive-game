import { Header } from "@/widgets/header";
import { GameBoard } from "@/widgets/game-board";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col p-4 sm:p-6">
      <Header />
      <GameBoard />
    </div>
  );
}
