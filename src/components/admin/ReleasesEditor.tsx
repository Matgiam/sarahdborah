"use client";

import { useState } from "react";

import type { Release } from "@/lib/content";
import { saveReleases } from "@/app/(admin)/admin/actions";
import {
  AddButton,
  Button,
  Card,
  EmptyState,
  I18nField,
  RowActions,
  SaveBar,
  TextField,
} from "./fields";
import { ImageUpload, AudioUpload } from "./upload";
import { useSave } from "./useSave";

function blankRelease(): Release {
  return {
    slug: "",
    title: "",
    year: String(new Date().getFullYear()),
    kind: { fr: "Single", en: "Single" },
    blurb: { fr: "", en: "" },
    tracks: [],
    link: "",
    spotifyLink: "",
    appleLink: "",
    itunesLink: "",
    audio: "",
    cover: "",
    coverSize: 1200,
    artwork: "",
  };
}

export default function ReleasesEditor({ initial }: { initial: Release[] }) {
  const [baseline, setBaseline] = useState<Release[]>(() => structuredClone(initial));
  const [draft, setDraft] = useState<Release[]>(() => structuredClone(initial));
  const { pending, status, run } = useSave();

  const patch = (index: number, change: Partial<Release>) =>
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
            Musique
          </h1>
          <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
            Ajoutez des singles ou albums, leur pochette, un extrait audio et un
            lien d&apos;écoute.
          </p>
        </div>
        <AddButton onClick={() => setDraft([...draft, blankRelease()])}>
          Ajouter une sortie
        </AddButton>
      </div>

      {draft.length === 0 ? (
        <EmptyState>
          Aucune sortie pour le moment. Cliquez sur « Ajouter une sortie ».
        </EmptyState>
      ) : (
        <div className="space-y-6">
          {draft.map((release, index) => (
            <Card key={index}>
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                  Sortie {index + 1}
                </p>
                <RowActions
                  onUp={() => moveItem(index, index - 1)}
                  onDown={() => moveItem(index, index + 1)}
                  onRemove={() =>
                    setDraft(draft.filter((_, i) => i !== index))
                  }
                  disableUp={index === 0}
                  disableDown={index === draft.length - 1}
                />
              </div>

              <div className="space-y-4">
                <ImageUpload
                  label="Pochette"
                  value={release.cover}
                  folder="covers"
                  hint="Carré de préférence. Le fichier est envoyé dans Supabase Storage."
                  onChange={(image) =>
                    patch(index, {
                      cover: image.url,
                      coverSize: image.width ?? release.coverSize,
                    })
                  }
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    label="Titre"
                    value={release.title}
                    onChange={(event) => patch(index, { title: event.target.value })}
                  />
                  <TextField
                    label="Année"
                    value={release.year}
                    onChange={(event) => patch(index, { year: event.target.value })}
                  />
                </div>

                <I18nField
                  label="Type (single, album…)"
                  value={release.kind}
                  onChange={(kind) => patch(index, { kind })}
                />

                <I18nField
                  label="Description"
                  value={release.blurb}
                  multiline
                  rows={4}
                  onChange={(blurb) => patch(index, { blurb })}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    label="Lien d'écoute (ancien)"
                    hint="Lien principal conservé pour compatibilité."
                    value={release.link ?? ""}
                    onChange={(event) =>
                      patch(index, { link: event.target.value })
                    }
                  />
                  <TextField
                    label="Regroupement de pochette"
                    hint="Deux sorties avec la même valeur n'apparaissent qu'une fois sur l'accueil."
                    value={release.artwork}
                    onChange={(event) =>
                      patch(index, { artwork: event.target.value })
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <TextField
                    label="Lien Spotify"
                    hint="Lien direct vers le chant."
                    value={release.spotifyLink ?? release.link ?? ""}
                    onChange={(event) =>
                      patch(index, { spotifyLink: event.target.value })
                    }
                  />
                  <TextField
                    label="Lien Apple Music"
                    hint="Lien direct vers le chant."
                    value={release.appleLink ?? ""}
                    onChange={(event) =>
                      patch(index, { appleLink: event.target.value })
                    }
                  />
                  <TextField
                    label="Lien iTunes"
                    hint="Lien d'achat iTunes, si disponible."
                    value={release.itunesLink ?? ""}
                    onChange={(event) =>
                      patch(index, { itunesLink: event.target.value })
                    }
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                      Extraits / pistes
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        patch(index, {
                          tracks: [...(release.tracks ?? []), ""],
                        })
                      }
                    >
                      + Piste
                    </Button>
                  </div>
                  {(release.tracks ?? []).length === 0 ? (
                    <p className="text-[0.8rem] text-ink-3">Aucune piste listée.</p>
                  ) : (
                    <div className="space-y-2">
                      {(release.tracks ?? []).map((track, trackIndex) => (
                        <div key={trackIndex} className="flex items-center gap-2">
                          <input
                            value={track}
                            onChange={(event) => {
                              const tracks = (release.tracks ?? []).slice();
                              tracks[trackIndex] = event.target.value;
                              patch(index, { tracks });
                            }}
                            className="w-full rounded-[0.2rem] border border-ink/15 bg-paper px-3 py-2 text-[0.9rem] focus:border-terracotta focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              patch(index, {
                                tracks: (release.tracks ?? []).filter(
                                  (_, i) => i !== trackIndex,
                                ),
                              })
                            }
                            className="shrink-0 rounded-full px-2 py-1 text-[0.68rem] font-semibold tracking-[0.08em] text-terracotta uppercase hover:bg-terracotta/10"
                          >
                            Retirer
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <AudioUpload
                  value={release.audio ?? ""}
                  folder="audio"
                  onChange={(audio) => patch(index, { audio })}
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      <SaveBar
        pending={pending}
        status={status}
        onSave={() => run(() => saveReleases(draft), () => setBaseline(draft))}
        onReset={() => setDraft(structuredClone(baseline))}
      />
    </div>
  );
}
