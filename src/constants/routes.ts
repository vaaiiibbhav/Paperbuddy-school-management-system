import type { UserRole } from "@/types/auth";

export const ROUTES = {
  home: "/",
  login: "/login",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  dashboard: "/dashboard",
  configuration: "/configuration",
  parent: "/parent",
  unauthorized: "/unauthorized",
  forbidden: "/forbidden",
} as const;

export const PUBLIC_ROUTES = [
  ROUTES.login,
  ROUTES.forgotPassword,
  ROUTES.resetPassword,
] as const;

export const ROLE_HOME: Record<UserRole, string> = {
  SUPER_ADMIN: ROUTES.dashboard,
  SCHOOL_ADMIN: ROUTES.dashboard,
  ACCOUNTANT: ROUTES.dashboard,
  CASHIER: ROUTES.dashboard,
  PARENT: ROUTES.parent,
};

export const ROUTE_ROLES: Record<string, UserRole[]> = {
  [ROUTES.dashboard]: ["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT", "CASHIER"],
  [ROUTES.configuration]: ["SUPER_ADMIN", "SCHOOL_ADMIN"],
  [ROUTES.parent]: ["PARENT"],
};
