import type { Metadata } from "next";
import "./globals.css";

import { AppProvider } from "@/providers/app-provider";

export const metadata: Metadata = {
  title: {
    default: "Smart FinTech Solutions",
    template: "%s | Smart FinTech Solutions",
  },
  description: "Enterprise School ERP & FinTech Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}