import type { Metadata } from "next";

import { getSiteContent } from "@/lib/cms";
import BioEditor from "@/components/admin/BioEditor";

export const metadata: Metadata = { title: "Biographie" };

export default async function AdminBioPage() {
  const content = await getSiteContent();
  return (
    <BioEditor
      initialTimeline={content.timeline}
      initialInfluences={content.influences}
    />
  );
}
