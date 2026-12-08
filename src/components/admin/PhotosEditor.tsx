"use client";

import { useState } from "react";

import type { Photo } from "@/lib/content";
import { savePhotos } from "@/app/(admin)/admin/actions";
import {
  AddButton,
  Card,
  EmptyState,
  I18nField,
  RowActions,
  SaveBar,
  TextField,
} from "./fields";
import { ImageUpload } from "./upload";
import { useSave } from "./useSave";

function blankPhoto(): Photo {
  return {
    src: "",
    width: 1600,
    height: 1600,
    alt: { fr: "", en: "" },
    credit: "",
  };
}

export default function PhotosEditor({ initial }: { initial: Photo[] }) {
  const [baseline, setBaseline] = useState<Photo[]>(() => structuredClone(initial));
  const [draft, setDraft] = useState<Photo[]>(() => structuredClone(initial));
  const { pending, status, run } = useSave();

  const patch = (index: number, change: Partial<Photo>) =>
    setDraft((current) =>
      current.map((item, i) => (i === index ? { ...item, ...change } : item)),
    );

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= draft.length) return;
    const copy = draft.slice();
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    setDraft(copy);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl leading-tight tracking-[-0.02em]">
            Photos
          </h1>
          <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
            La galerie publique, dans l&apos;ordre d&apos;affichage. Pensez à
            décrire chaque photo pour l&apos;accessibilité et le référencement.
          </p>
        </div>
        <AddButton onClick={() => setDraft([...draft, blankPhoto()])}>
          Ajouter une photo
        </AddButton>
      </div>

      {draft.length === 0 ? (
        <EmptyState>
          Aucune photo pour le moment. Cliquez sur « Ajouter une photo ».
        </EmptyState>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {draft.map((photo, index) => (
            <Card key={index}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                  Photo {index + 1}
                </p>
                <RowActions
                  onUp={() => moveItem(index, index - 1)}
                  onDown={() => moveItem(index, index + 1)}
                  onRemove={() => setDraft(draft.filter((_, i) => i !== index))}
                  disableUp={index === 0}
                  disableDown={index === draft.length - 1}
                />
              </div>

              <div className="space-y-4">
                <ImageUpload
                  label="Fichier"
                  value={photo.src}
                  folder="gallery"
                  onChange={(image) =>
                    patch(index, {
                      src: image.url,
                      width: image.width ?? photo.width,
                      height: image.height ?? photo.height,
                    })
                  }
                />
                <I18nField
                  label="Description (alt)"
                  value={photo.alt}
                  multiline
                  rows={2}
                  onChange={(alt) => patch(index, { alt })}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    label="Crédit photo"
                    value={photo.credit ?? ""}
                    onChange={(event) =>
                      patch(index, { credit: event.target.value })
                    }
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <TextField
                      label="Largeur"
                      type="number"
                      value={photo.width}
                      onChange={(event) =>
                        patch(index, { width: Number(event.target.value) || 1600 })
                      }
                    />
                    <TextField
                      label="Hauteur"
                      type="number"
                      value={photo.height}
                      onChange={(event) =>
                        patch(index, { height: Number(event.target.value) || 1600 })
                      }
                    />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <SaveBar
        pending={pending}
        status={status}
        onSave={() => run(() => savePhotos(draft), () => setBaseline(draft))}
        onReset={() => setDraft(structuredClone(baseline))}
      />
    </div>
  );
}
