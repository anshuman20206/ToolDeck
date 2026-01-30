import { TerminalSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-bold text-foreground", className)}>
      <TerminalSquare className="h-7 w-7 text-primary" />
      <span className="text-xl font-headline">TechDeck</span>
    </div>
  );
}
