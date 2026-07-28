import { redirectToRoleHome } from "@/lib/auth/session";

export default async function Home() {
  await redirectToRoleHome();
}
