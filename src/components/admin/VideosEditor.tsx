"use client";

import { useState } from "react";

import type { Video } from "@/lib/content";
import { saveVideos } from "@/app/(admin)/admin/actions";
import {
  AddButton,
  Card,
  EmptyState,
  I18nField,
  RowActions,
  SaveBar,
  TextField,
} from "./fields";
import { useSave } from "./useSave";

function blankVideo(): Video {
  return {
    id: "",
    title: "",
    kind: { fr: "Clip officiel", en: "Official video" },
    uploadDate: new Date().toISOString(),
    description: { fr: "", en: "" },
  };
}

export default function VideosEditor({ initial }: { initial: Video[] }) {
  const [baseline, setBaseline] = useState<Video[]>(() => structuredClone(initial));
  const [draft, setDraft] = useState<Video[]>(() => structuredClone(initial));
  const { pending, status, run } = useSave();

  const patch = (index: number, change: Partial<Video>) =>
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
            Vidéos
          </h1>
          <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
            Clips et audios YouTube. La première vidéo de la liste est mise en
            avant sur la page Vidéos.
          </p>
        </div>
        <AddButton onClick={() => setDraft([...draft, blankVideo()])}>
          Ajouter une vidéo
        </AddButton>
      </div>

      {draft.length === 0 ? (
        <EmptyState>
          Aucune vidéo pour le moment. Cliquez sur « Ajouter une vidéo ».
        </EmptyState>
      ) : (
        <div className="space-y-6">
          {draft.map((video, index) => (
            <Card key={index}>
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                  Vidéo {index + 1}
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
                <TextField
                  label="Lien YouTube ou identifiant"
                  hint="Ex. https://www.youtube.com/watch?v=… ou l'identifiant de 11 caractères."
                  value={video.id}
                  onChange={(event) => patch(index, { id: event.target.value })}
                />
                <TextField
                  label="Titre"
                  value={video.title}
                  onChange={(event) => patch(index, { title: event.target.value })}
                />
                <I18nField
                  label="Type"
                  value={video.kind}
                  onChange={(kind) => patch(index, { kind })}
                />
                <TextField
                  label="Date de publication"
                  hint="Format ISO, ex. 2025-01-01T12:00:00Z"
                  value={video.uploadDate}
                  onChange={(event) =>
                    patch(index, { uploadDate: event.target.value })
                  }
                />
                <I18nField
                  label="Description"
                  value={video.description}
                  multiline
                  rows={3}
                  onChange={(description) => patch(index, { description })}
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      <SaveBar
        pending={pending}
        status={status}
        onSave={() => run(() => saveVideos(draft), () => setBaseline(draft))}
        onReset={() => setDraft(structuredClone(baseline))}
      />
    </div>
  );
}
