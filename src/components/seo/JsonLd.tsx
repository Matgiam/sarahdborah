import { graph } from "@/lib/schema";

/**
 * Emits one application/ld+json block. The payload comes from our own
 * content module and is serialised with JSON.stringify, so the only
 * character that could break out of the script element is "<".
 */
export default function JsonLd({ nodes }: { nodes: Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: graph(nodes).replace(/</g, "\\u003c"),
      }}
    />
  );
}
