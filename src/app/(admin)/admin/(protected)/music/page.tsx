import type { Metadata } from "next";

import { getSiteContent } from "@/lib/cms";
import ReleasesEditor from "@/components/admin/ReleasesEditor";

export const metadata: Metadata = { title: "Musique" };

export default async function AdminMusicPage() {
  const content = await getSiteContent();
  return <ReleasesEditor initial={content.releases} />;
}
