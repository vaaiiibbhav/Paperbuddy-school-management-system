"use client";

import { ThemeProvider } from "./theme-provider";
import { QueryProvider } from "./query-provider";
import { Toaster } from "@/components/ui/sonner";

interface AppProviderProps {
  children: React.ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <ThemeProvider>
      <QueryProvider>
        {children}
        <Toaster
          richColors
          position="top-right"
          closeButton
          duration={3000}
        />
      </QueryProvider>
    </ThemeProvider>
  );
}