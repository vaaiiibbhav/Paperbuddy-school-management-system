import { AuthCard } from "@/features/auth/components/auth-card";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCard description="Receive a password reset link by email." title="Forgot password">
      <ForgotPasswordForm />
    </AuthCard>
  );
}
