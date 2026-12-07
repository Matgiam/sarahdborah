import type { Metadata } from "next";

import { getSiteContent } from "@/lib/cms";
import ImagesEditor from "@/components/admin/ImagesEditor";

export const metadata: Metadata = { title: "Images des pages" };

export default async function AdminImagesPage() {
  const content = await getSiteContent();
  return <ImagesEditor initial={content.images} />;
}
