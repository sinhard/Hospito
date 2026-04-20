import { logout } from "@/lib/actions/auth";

export async function POST() {
  await logout();
  // logout() throws a redirect, so this won't be reached
}
