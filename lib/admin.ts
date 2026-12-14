import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export function adminToken() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return createHash("sha256").update(`jacket-junction:${password}`).digest("hex");
}

export async function isAdmin() {
  const token = adminToken();
  if (!token) return false;
  const cookie = (await cookies()).get("jj-admin")?.value ?? "";
  if (cookie.length !== token.length) return false;
  return timingSafeEqual(Buffer.from(cookie), Buffer.from(token));
}
