import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";

interface ModeToggleProps {
  isEditMode: boolean;
  onToggle: () => void;
}

export default function ModeToggle({ isEditMode, onToggle }: ModeToggleProps) {
  return (
    <Button
      variant="ghost"
      className="w-full justify-start gap-3"
      onClick={onToggle}
      data-testid="button-mode-toggle"
    >
      {isEditMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
      <span>{isEditMode ? "View Mode" : "Edit Mode"}</span>
    </Button>
  );
}
