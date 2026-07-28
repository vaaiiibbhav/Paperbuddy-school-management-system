"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/constants/routes";
import { createClient } from "@/lib/supabase/client";
import { forgotPasswordSchema } from "../schemas";

export function ForgotPasswordForm() {
  const [isPending, setIsPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setIsPending(true);

    const formData = new FormData(event.currentTarget);
    const result = forgotPasswordSchema.safeParse({
      email: formData.get("email"),
    });

    if (!result.success) {
      setMessage(result.error.issues[0]?.message ?? "Enter a valid email address.");
      setIsPending(false);
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(result.data.email, {
      redirectTo: `${window.location.origin}${ROUTES.resetPassword}`,
    });

    if (error) {
      setMessage(error.message);
      setIsPending(false);
      return;
    }

    toast.success("Password reset link sent.");
    setMessage("Check your email for the reset link.");
    setIsPending(false);
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" autoComplete="email" type="email" required />
      </div>
      {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
      <Button className="w-full" disabled={isPending} type="submit">
        {isPending ? <Loader2 className="animate-spin" /> : null}
        Send reset link
      </Button>
      <Button asChild className="w-full" type="button" variant="link">
        <Link href={ROUTES.login}>Back to login</Link>
      </Button>
    </form>
  );
}
