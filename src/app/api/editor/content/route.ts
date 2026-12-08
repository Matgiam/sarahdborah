import { NextResponse } from "next/server";

import { isAdminUser } from "@/lib/auth";
import { readStoredContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

/**
 * Fresh content used to seed the inline editor's draft. Admin-only: the public
 * pages keep using the static/ISR content and never fetch this route.
 */
export async function GET() {
  if (!(await isAdminUser())) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  try {
    const content = await readStoredContent();
    return NextResponse.json({ content });
  } catch {
    return NextResponse.json(
      { error: "Impossible de lire le contenu." },
      { status: 500 },
    );
  }
}
