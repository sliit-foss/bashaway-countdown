import { NextRequest } from "next/server";

export function isAdminKey(key: unknown): boolean {
  const expected = process.env.ADMIN_SECRET_KEY;
  return !!expected && key === expected;
}

export function isAdminRequest(request: NextRequest): boolean {
  return isAdminKey(request.headers.get("x-admin-key"));
}
