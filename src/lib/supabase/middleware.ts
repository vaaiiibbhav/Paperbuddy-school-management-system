import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { PUBLIC_ROUTES, ROLE_HOME, ROUTE_ROLES, ROUTES } from "@/constants/routes";
import type { Database } from "./types";
import type { UserRole } from "@/types/auth";

function isPublicPath(pathname: string) {
  return PUBLIC_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

function getRouteRoles(pathname: string) {
  const route = Object.keys(ROUTE_ROLES).find((prefix) => pathname.startsWith(prefix));

  return route ? ROUTE_ROLES[route] : null;
}

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return response;
  }

  const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { pathname } = request.nextUrl;

  if (user && isPublicPath(pathname)) {
    const role = (user.app_metadata.role ?? user.user_metadata.role ?? "PARENT") as UserRole;

    return NextResponse.redirect(new URL(ROLE_HOME[role] ?? ROUTES.dashboard, request.url));
  }

  if (!user && !isPublicPath(pathname)) {
    const redirectUrl = new URL(ROUTES.login, request.url);
    redirectUrl.searchParams.set("next", pathname);

    return NextResponse.redirect(redirectUrl);
  }

  const allowedRoles = getRouteRoles(pathname);

  if (user && allowedRoles) {
    const role = (user.app_metadata.role ?? user.user_metadata.role) as UserRole | undefined;

    if (!role || !allowedRoles.includes(role)) {
      return NextResponse.redirect(new URL(ROUTES.forbidden, request.url));
    }
  }

  return response;
}
