import type { Metadata } from "next";

import { getSiteContent } from "@/lib/cms";
import VideosEditor from "@/components/admin/VideosEditor";

export const metadata: Metadata = { title: "Vidéos" };

export default async function AdminVideosPage() {
  const content = await getSiteContent();
  return <VideosEditor initial={content.videos} />;
}
