import { cn } from "cn";
import { type MoveResult } from "../model/types";

const STATE_CLASS: Record<MoveResult, string> = {
  win: "border-win shadow-[0_0_32px_-8px_var(--win)]",
  lose: "border-border opacity-70 animate-shake",
  draw: "border-primary"
};

type Props = {
  label: string;
  title: string | null;
  state: MoveResult | null;
  delayed?: boolean;
};

export function MoveCard({ label, title, state, delayed }: Props) {
  return (
    <div
      className={cn(
        "bg-muted flex h-30 w-30 flex-col items-center justify-center gap-2 rounded-2xl border-2 p-4 text-center transition-all duration-500 sm:h-40 sm:w-46",
        state ? STATE_CLASS[state] : "border-border"
      )}
    >
      <span className="text-muted-foreground text-xs tracking-widest uppercase">{label}</span>
      {title === null ? (
        <span className="font-display text-muted-foreground animate-pulse text-5xl">?</span>
      ) : (
        <span
          key={title}
          className="animate-reveal font-display text-base break-all sm:text-lg"
          style={delayed ? { animationDelay: "300ms" } : undefined}
        >
          {title}
        </span>
      )}
    </div>
  );
}
