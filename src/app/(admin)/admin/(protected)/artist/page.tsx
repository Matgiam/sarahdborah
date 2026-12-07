import type { Metadata } from "next";

import { getSiteContent } from "@/lib/cms";
import ArtistEditor from "@/components/admin/ArtistEditor";

export const metadata: Metadata = { title: "L'artiste & réseaux" };

export default async function AdminArtistPage() {
  const content = await getSiteContent();
  return <ArtistEditor initial={content.artist} />;
}
