"use client";

import { useState } from "react";

import type { Milestone } from "@/lib/content";
import { saveBiography } from "@/app/(admin)/admin/actions";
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

function blankMilestone(): Milestone {
  return { year: "", title: { fr: "", en: "" }, body: { fr: "", en: "" } };
}

export default function BioEditor({
  initialTimeline,
  initialInfluences,
}: {
  initialTimeline: Milestone[];
  initialInfluences: string[];
}) {
  const [baselineTimeline, setBaselineTimeline] = useState<Milestone[]>(() =>
    structuredClone(initialTimeline),
  );
  const [baselineInfluences, setBaselineInfluences] = useState<string[]>(() =>
    structuredClone(initialInfluences),
  );
  const [timeline, setTimeline] = useState<Milestone[]>(() =>
    structuredClone(initialTimeline),
  );
  const [influences, setInfluences] = useState<string[]>(() =>
    structuredClone(initialInfluences),
  );
  const { pending, status, run } = useSave();

  const patch = (index: number, change: Partial<Milestone>) =>
    setTimeline((current) =>
      current.map((item, i) => (i === index ? { ...item, ...change } : item)),
    );

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= timeline.length) return;
    const copy = timeline.slice();
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    setTimeline(copy);
  };

  const moveInfluence = (from: number, to: number) => {
    if (to < 0 || to >= influences.length) return;
    const copy = influences.slice();
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    setInfluences(copy);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl leading-tight tracking-[-0.02em]">
          Biographie
        </h1>
        <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
          Le parcours (frise chronologique) et les inspirations. Les textes
          d&apos;introduction se modifient dans « Textes du site ».
        </p>
      </div>

      <div className="space-y-6">
        <Card
          title="Parcours"
          description="Chaque étape affiche une année, un titre et un texte."
          actions={
            <AddButton onClick={() => setTimeline([...timeline, blankMilestone()])}>
              Ajouter une étape
            </AddButton>
          }
        >
          {timeline.length === 0 ? (
            <EmptyState>Aucune étape pour le moment.</EmptyState>
          ) : (
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="rounded-[0.3rem] border border-ink/10 bg-cream-2 p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                      Étape {index + 1}
                    </p>
                    <RowActions
                      onUp={() => moveItem(index, index - 1)}
                      onDown={() => moveItem(index, index + 1)}
                      onRemove={() =>
                        setTimeline(timeline.filter((_, i) => i !== index))
                      }
                      disableUp={index === 0}
                      disableDown={index === timeline.length - 1}
                    />
                  </div>
                  <div className="space-y-4">
                    <TextField
                      label="Année ou symbole"
                      value={item.year}
                      onChange={(event) =>
                        patch(index, { year: event.target.value })
                      }
                    />
                    <I18nField
                      label="Titre"
                      value={item.title}
                      onChange={(title) => patch(index, { title })}
                    />
                    <I18nField
                      label="Texte"
                      value={item.body}
                      multiline
                      rows={3}
                      onChange={(body) => patch(index, { body })}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card
          title="Inspirations"
          description="Noms affichés en grand sur la page Biographie."
          actions={
            <AddButton onClick={() => setInfluences([...influences, ""])}>
              Ajouter
            </AddButton>
          }
        >
          {influences.length === 0 ? (
            <EmptyState>Aucune inspiration listée.</EmptyState>
          ) : (
            <div className="space-y-2">
              {influences.map((name, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    value={name}
                    onChange={(event) => {
                      const copy = influences.slice();
                      copy[index] = event.target.value;
                      setInfluences(copy);
                    }}
                    className="w-full rounded-[0.2rem] border border-ink/15 bg-paper px-3 py-2 text-[0.9rem] focus:border-terracotta focus:outline-none"
                  />
                  <RowActions
                    onUp={() => moveInfluence(index, index - 1)}
                    onDown={() => moveInfluence(index, index + 1)}
                    onRemove={() =>
                      setInfluences(influences.filter((_, i) => i !== index))
                    }
                    disableUp={index === 0}
                    disableDown={index === influences.length - 1}
                    removeLabel="Retirer"
                  />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <SaveBar
        pending={pending}
        status={status}
        onSave={() =>
          run(() => saveBiography(timeline, influences), () => {
            setBaselineTimeline(timeline);
            setBaselineInfluences(influences);
          })
        }
        onReset={() => {
          setTimeline(structuredClone(baselineTimeline));
          setInfluences(structuredClone(baselineInfluences));
        }}
      />
    </div>
  );
}
