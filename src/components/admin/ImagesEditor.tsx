"use client";

import { useState } from "react";

import type { SiteImages } from "@/lib/content";
import { siteImageKeys } from "@/lib/content";
import { saveImages } from "@/app/(admin)/admin/actions";
import { Card, I18nField, SaveBar, TextField } from "./fields";
import { ImageUpload } from "./upload";
import { useSave } from "./useSave";

const labels: Record<keyof SiteImages, string> = {
  hero: "Accueil — grande image",
  about: "Accueil — section « L'artiste »",
  liveBand: "Accueil — bandeau live",
  bio: "Page biographie",
  shows: "Page concerts",
  contact: "Page contact",
};

export default function ImagesEditor({ initial }: { initial: SiteImages }) {
  const [baseline, setBaseline] = useState<SiteImages>(() =>
    structuredClone(initial),
  );
  const [draft, setDraft] = useState<SiteImages>(() =>
    structuredClone(initial),
  );
  const { pending, status, run } = useSave();

  const patch = (key: keyof SiteImages, change: Partial<SiteImages[keyof SiteImages]>) =>
    setDraft((current) => ({
      ...current,
      [key]: { ...current[key], ...change },
    }));

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl leading-tight tracking-[-0.02em]">
          Images des pages
        </h1>
        <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
          Les grandes images utilisées sur l&apos;accueil et les pages intérieures.
          Pour la galerie, utilisez la page « Photos ».
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {siteImageKeys.map((key) => {
          const image = draft[key];
          return (
            <Card key={key} title={labels[key]}>
              <div className="space-y-4">
                <ImageUpload
                  label="Image"
                  value={image.src}
                  folder={key}
                  onChange={(uploaded) =>
                    patch(key, {
                      src: uploaded.url,
                      width: uploaded.width ?? image.width,
                      height: uploaded.height ?? image.height,
                    })
                  }
                />
                <I18nField
                  label="Description (alt)"
                  value={image.alt}
                  multiline
                  rows={2}
                  onChange={(alt) => patch(key, { alt })}
                />
                <div className="grid grid-cols-2 gap-3">
                  <TextField
                    label="Largeur"
                    type="number"
                    value={image.width}
                    onChange={(event) =>
                      patch(key, { width: Number(event.target.value) || 1200 })
                    }
                  />
                  <TextField
                    label="Hauteur"
                    type="number"
                    value={image.height}
                    onChange={(event) =>
                      patch(key, { height: Number(event.target.value) || 1200 })
                    }
                  />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <SaveBar
        pending={pending}
        status={status}
        onSave={() => run(() => saveImages(draft), () => setBaseline(draft))}
        onReset={() => setDraft(structuredClone(baseline))}
      />
    </div>
  );
}
