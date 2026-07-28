import { cn } from "@/lib/utils";

export function FormMessage({ children, className }: { children?: React.ReactNode; className?: string }) {
  if (!children) {
    return null;
  }

  return <p className={cn("text-sm text-destructive", className)}>{children}</p>;
}
