import { BookOpen } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/shared/ui/dialog";
import { buttonVariants } from "@/shared/ui/button";
import { RulesContent } from "./rules-content";

export function RulesDialog() {
  return (
    <Dialog>
      <DialogTrigger className={buttonVariants({ variant: "secondary" })}>
        <BookOpen />
        Rules
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rules</DialogTitle>
          <DialogDescription>Pick a move to see what it beats and what beats it.</DialogDescription>
        </DialogHeader>
        <RulesContent />
      </DialogContent>
    </Dialog>
  );
}
