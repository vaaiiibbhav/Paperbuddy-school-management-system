import { requireRole } from "@/lib/auth/session";

import { configurationModules } from "../schemas";
import type { ConfigurationModuleKey } from "../types";
import { ConfigurationModulePage } from "./configuration-module-page";

export async function ConfigurationRoutePage({ moduleKey }: { moduleKey: ConfigurationModuleKey }) {
  const session = await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN"]);

  return <ConfigurationModulePage module={configurationModules[moduleKey]} role={session.user.role} />;
}
