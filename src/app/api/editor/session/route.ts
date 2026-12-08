import { NextResponse } from "next/server";

import { isAdminUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Lets the public site know whether the signed-in visitor may edit inline. */
export async function GET() {
  try {
    return NextResponse.json({ admin: await isAdminUser() });
  } catch {
    return NextResponse.json({ admin: false });
  }
}
