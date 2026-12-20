import { cn } from "cn";
import { buttonVariants } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/shared/ui/dialog";

interface VerifyDialogProps {
  secretKey: string;
  computerMove: string;
  hmac: string;
}

export function VerifyDialog({ secretKey, computerMove, hmac }: VerifyDialogProps) {
  return (
    <Dialog>
      <DialogTrigger className={cn(buttonVariants({ variant: "secondary" }), "p-5")}>
        Verify fairness
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Verify fairness</DialogTitle>
          <DialogDescription>
            Calculate <b>HMAC-SHA256</b> for the move, using the key, with the help of any online
            tool, and compare the result.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-sm break-all">
          <div>
            <h3>Computer move</h3>
            <span className="text-muted-foreground">{computerMove}</span>
          </div>
          <div>
            <h3>Key</h3>
            <span className="text-muted-foreground">{secretKey}</span>
          </div>
          <div>
            <h3>HMAC</h3>
            <span className="text-muted-foreground">{hmac}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
