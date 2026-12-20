"use client";

import { useState } from "react";
import { Settings } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/shared/ui/dialog";
import { SettingsForm } from "./settings-form";
import { Button, buttonVariants } from "@/shared/ui/button";

export function SettingsDialog() {
  const [open, setOpen] = useState(false);
  const [showRules, setShowRules] = useState(false);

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
            Each move beats the half of the circle that follows it.{" "}
            <Button variant="link" className="px-0" onClick={() => setShowRules((v) => !v)}>
              {showRules ? "Hide" : "Show"} rules
            </Button>
          </DialogDescription>
        </DialogHeader>
        <SettingsForm onSave={() => setOpen(false)} showRules={showRules} />
      </DialogContent>
    </Dialog>
  );
}
