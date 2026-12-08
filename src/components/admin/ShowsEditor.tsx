"use client";

import { useState } from "react";

import type { Show } from "@/lib/content";
import { saveShows } from "@/app/(admin)/admin/actions";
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

function blankShow(): Show {
  return {
    date: "",
    dateLabel: { fr: "", en: "" },
    venue: "",
    city: "",
    time: "",
  };
}

export default function ShowsEditor({ initial }: { initial: Show[] }) {
  const [baseline, setBaseline] = useState<Show[]>(() => structuredClone(initial));
  const [draft, setDraft] = useState<Show[]>(() => structuredClone(initial));
  const { pending, status, run } = useSave();

  const patch = (index: number, change: Partial<Show>) =>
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
            Concerts
          </h1>
          <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
            Les dates « à venir » apparaissent en premier ; les dates passées
            basculent automatiquement dans l&apos;archive.
          </p>
        </div>
        <AddButton onClick={() => setDraft([...draft, blankShow()])}>
          Ajouter une date
        </AddButton>
      </div>

      {draft.length === 0 ? (
        <EmptyState>
          Aucune date pour le moment. Cliquez sur « Ajouter une date ».
        </EmptyState>
      ) : (
        <div className="space-y-5">
          {draft.map((show, index) => (
            <Card key={index}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                  Date {index + 1}
                </p>
                <RowActions
                  onUp={() => moveItem(index, index - 1)}
                  onDown={() => moveItem(index, index + 1)}
                  onRemove={() => setDraft(draft.filter((_, i) => i !== index))}
                  disableUp={index === 0}
                  disableDown={index === draft.length - 1}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  label="Date"
                  type="date"
                  value={show.date ?? ""}
                  onChange={(event) =>
                    patch(index, { date: event.target.value })
                  }
                />
                <TextField
                  label="Heure"
                  hint="Optionnel, ex. 20:30"
                  value={show.time ?? ""}
                  onChange={(event) =>
                    patch(index, { time: event.target.value })
                  }
                />
                <TextField
                  label="Lieu / salle"
                  value={show.venue}
                  onChange={(event) =>
                    patch(index, { venue: event.target.value })
                  }
                />
                <TextField
                  label="Ville"
                  value={show.city}
                  onChange={(event) => patch(index, { city: event.target.value })}
                />
              </div>

              <div className="mt-4">
                <I18nField
                  label="Date affichée (laisser vide pour la générer automatiquement)"
                  value={show.dateLabel}
                  onChange={(dateLabel) => patch(index, { dateLabel })}
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      <SaveBar
        pending={pending}
        status={status}
        onSave={() => run(() => saveShows(draft), () => setBaseline(draft))}
        onReset={() => setDraft(structuredClone(baseline))}
      />
    </div>
  );
}
