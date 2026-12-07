import type { Metadata } from "next";

import { getSiteContent } from "@/lib/cms";
import PhotosEditor from "@/components/admin/PhotosEditor";

export const metadata: Metadata = { title: "Photos" };

export default async function AdminPhotosPage() {
  const content = await getSiteContent();
  return <PhotosEditor initial={content.photos} />;
}
