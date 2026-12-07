import type { Metadata } from "next";

import { getSiteContent } from "@/lib/cms";
import ShowsEditor from "@/components/admin/ShowsEditor";

export const metadata: Metadata = { title: "Concerts" };

export default async function AdminShowsPage() {
  const content = await getSiteContent();
  return <ShowsEditor initial={content.shows} />;
}
