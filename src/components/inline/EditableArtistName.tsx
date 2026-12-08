"use client";

import { splitArtistName } from "@/lib/content";
import EditableText from "./EditableText";

export default function EditableArtistName({ value }: { value: string }) {
  return (
    <EditableText
      path={["artist", "name"]}
      value={value}
      label="Nom de l'artiste"
    >
      {(name) => {
        const brand = splitArtistName(name);
        return (
          <>
            {brand.first}
            {brand.last && (
              <>
                <br />
                <span className="text-gold-2 italic">{brand.last}</span>
              </>
            )}
          </>
        );
      }}
    </EditableText>
  );
}
