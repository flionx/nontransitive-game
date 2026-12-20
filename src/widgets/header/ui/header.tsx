import { SettingsDialog } from "@/features/edit-moves";
import { RulesDialog } from "@/features/show-rules";

export function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-2 lg:justify-around">
      <h1 className="font-display text-xl font-bold text-nowrap sm:text-2xl">Nontransitive game</h1>
      <div className="flex gap-2">
        <RulesDialog />
        <SettingsDialog />
      </div>
    </header>
  );
}
