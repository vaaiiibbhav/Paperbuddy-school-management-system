import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { ROLE_HOME, ROUTES } from "@/constants/routes";
import { createClient } from "@/lib/supabase/server";
import type { AuthSession, AuthUserProfile, UserRole } from "@/types/auth";

function getRole(metadata: Record<string, unknown> | undefined): UserRole | undefined {
  return metadata?.role as UserRole | undefined;
}

export const getSession = cache(async (): Promise<AuthSession | null> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return null;
  }

  const role = getRole(user.app_metadata) ?? getRole(user.user_metadata) ?? "PARENT";
  const profile: AuthUserProfile = {
    id: user.id,
    email: user.email,
    name:
      (user.user_metadata.full_name as string | undefined) ??
      (user.user_metadata.name as string | undefined) ??
      user.email,
    role,
    schoolId: (user.app_metadata.school_id ?? user.user_metadata.school_id) as string | null | undefined,
  };

  return {
    user: profile,
  };
});

export async function requireAuth() {
  const session = await getSession();

  if (!session) {
    redirect(ROUTES.login);
  }

  return session;
}

export async function requireRole(roles: UserRole[]) {
  const session = await requireAuth();

  if (!roles.includes(session.user.role)) {
    redirect(ROUTES.forbidden);
  }

  return session;
}

export async function redirectToRoleHome() {
  const session = await getSession();

  if (!session) {
    redirect(ROUTES.login);
  }

  redirect(ROLE_HOME[session.user.role]);
}
