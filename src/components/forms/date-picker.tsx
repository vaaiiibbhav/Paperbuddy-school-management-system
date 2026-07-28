import { Input } from "@/components/ui/input";

export function DatePicker(props: React.ComponentProps<typeof Input>) {
  return <Input type="date" {...props} />;
}
