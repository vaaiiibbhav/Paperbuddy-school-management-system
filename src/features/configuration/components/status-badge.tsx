import { Badge } from "@/components/ui/badge";

export function ConfigurationStatusBadge({ status }: { status?: unknown }) {
  const value = String(status ?? "draft");
  const variant = value === "active" ? "default" : value === "archived" || value === "disabled" ? "secondary" : "outline";

  return <Badge variant={variant}>{value.replaceAll("_", " ")}</Badge>;
}
