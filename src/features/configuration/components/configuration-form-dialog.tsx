"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { FormMessage } from "@/components/forms/form-message";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { getDefaultValues } from "../schemas";
import type { ConfigurationModuleDefinition, ConfigurationRecord } from "../types";

interface ConfigurationFormDialogProps {
  module: ConfigurationModuleDefinition;
  open: boolean;
  record?: ConfigurationRecord | null;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: Record<string, unknown>) => void;
  isPending?: boolean;
}

export function ConfigurationFormDialog({
  module,
  open,
  record,
  onOpenChange,
  onSubmit,
  isPending,
}: ConfigurationFormDialogProps) {
  const form = useForm<Record<string, unknown>>({
    resolver: zodResolver(module.schema),
    defaultValues: getDefaultValues(module),
  });

  useEffect(() => {
    form.reset(record ? { ...getDefaultValues(module), ...record } : getDefaultValues(module));
  }, [form, module, record, open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{record ? `Edit ${module.title}` : `Create ${module.title}`}</DialogTitle>
          <DialogDescription>Validation here checks shape and required fields; backend services enforce business rules.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-4 sm:grid-cols-2">
            {module.fields.map((field) => {
              const error = form.formState.errors[field.name]?.message as string | undefined;

              if (field.type === "textarea") {
                return (
                  <div className="space-y-2 sm:col-span-2" key={field.name}>
                    <Label htmlFor={field.name}>{field.label}</Label>
                    <Textarea id={field.name} {...form.register(field.name)} />
                    <FormMessage>{error}</FormMessage>
                  </div>
                );
              }

              if (field.type === "select") {
                return (
                  <div className="space-y-2" key={field.name}>
                    <Label htmlFor={field.name}>{field.label}</Label>
                    <select
                      className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                      id={field.name}
                      {...form.register(field.name)}
                    >
                      {(field.options ?? []).map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <FormMessage>{error}</FormMessage>
                  </div>
                );
              }

              if (field.type === "checkbox") {
                return (
                  <label className="flex items-center gap-2 rounded-lg border p-3 text-sm" key={field.name}>
                    <input className="size-4" type="checkbox" {...form.register(field.name)} />
                    {field.label}
                  </label>
                );
              }

              return (
                <div className="space-y-2" key={field.name}>
                  <Label htmlFor={field.name}>{field.label}</Label>
                  <Input
                    id={field.name}
                    placeholder={field.placeholder}
                    type={field.type}
                    {...form.register(field.name)}
                  />
                  <FormMessage>{error}</FormMessage>
                </div>
              );
            })}
          </div>
          <DialogFooter>
            <Button disabled={isPending} type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button disabled={isPending} type="submit">
              {isPending ? <Loader2 className="animate-spin" /> : null}
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
