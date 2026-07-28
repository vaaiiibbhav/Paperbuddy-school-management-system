"use client";

import * as React from "react";

import { Input } from "@/components/ui/input";
import { FormField } from "@/components/common/form-field";
import { cn } from "@/lib/utils";

export interface TextInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      id,
      label,
      helperText,
      error,
      required,
      className,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    const describedBy = error
      ? `${inputId}-error`
      : helperText
      ? `${inputId}-helper`
      : undefined;

    return (
      <FormField
        id={inputId}
        label={label}
        required={required}
        error={error}
        helperText={helperText}
      >
        <Input
          ref={ref}
          id={inputId}
          className={cn(className)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          {...props}
        />
      </FormField>
    );
  }
);

TextInput.displayName = "TextInput";

export { TextInput };