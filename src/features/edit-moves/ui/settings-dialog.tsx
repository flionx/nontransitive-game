"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/shared/ui/dialog";
import { SettingsForm } from "./settings-form";
import { buttonVariants } from "@/shared/ui/button";
import { Settings } from "lucide-react";

export function SettingsDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={buttonVariants({ variant: "secondary" })}>
        <Settings />
        Settings
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Each move beats the half of the circle that follows it
          </DialogDescription>
        </DialogHeader>
        <SettingsForm onSave={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
