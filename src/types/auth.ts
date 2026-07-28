export const USER_ROLES = [
  "SUPER_ADMIN",
  "SCHOOL_ADMIN",
  "ACCOUNTANT",
  "CASHIER",
  "PARENT",
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export interface AuthUserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  schoolId?: string | null;
}

export interface AuthSession {
  user: AuthUserProfile;
  accessToken?: string;
}
