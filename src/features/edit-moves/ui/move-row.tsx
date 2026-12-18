import { type UseFormRegisterReturn } from "react-hook-form";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Trash } from "lucide-react";

interface MoveRowProps {
  inputProps: UseFormRegisterReturn;
  onRemove: () => void;
}

export function MoveRow({ inputProps, onRemove }: MoveRowProps) {
  return (
    <li className="flex items-center gap-2">
      <Input {...inputProps} />
      <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
        <Trash />
      </Button>
    </li>
  );
}
