"use client";

import { useState } from "react";

import type { Artist } from "@/lib/content";
import { saveArtist } from "@/app/(admin)/admin/actions";
import {
  AddButton,
  Card,
  EmptyState,
  RowActions,
  SaveBar,
  TextField,
} from "./fields";
import { useSave } from "./useSave";

export default function ArtistEditor({ initial }: { initial: Artist }) {
  const [baseline, setBaseline] = useState<Artist>(() => structuredClone(initial));
  const [draft, setDraft] = useState<Artist>(() => structuredClone(initial));
  const { pending, status, run } = useSave();

  const patch = (change: Partial<Artist>) =>
    setDraft((current) => ({ ...current, ...change }));

  const patchEmail = (key: keyof Artist["emails"], value: string) =>
    setDraft((current) => ({
      ...current,
      emails: { ...current.emails, [key]: value },
    }));

  const moveSocial = (from: number, to: number) => {
    if (to < 0 || to >= draft.social.length) return;
    const social = draft.social.slice();
    const [item] = social.splice(from, 1);
    social.splice(to, 0, item);
    patch({ social });
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl leading-tight tracking-[-0.02em]">
          L&apos;artiste &amp; réseaux
        </h1>
        <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
          Nom, adresses e-mail, plateformes d&apos;écoute et liens vers les
          réseaux sociaux.
        </p>
      </div>

      <div className="space-y-5">
        <Card title="Identité">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Nom de l'artiste"
              value={draft.name}
              onChange={(event) => patch({ name: event.target.value })}
            />
            <TextField
              label="Origine"
              hint="Ex. Belgique"
              value={draft.origin}
              onChange={(event) => patch({ origin: event.target.value })}
            />
          </div>
        </Card>

        <Card
          title="Adresses e-mail"
          description="La première adresse sert aussi de contact principal dans le pied de page."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField
              label="Booking / invitations"
              type="email"
              value={draft.emails.booking}
              onChange={(event) => patchEmail("booking", event.target.value)}
            />
            <TextField
              label="Management"
              type="email"
              value={draft.emails.management}
              onChange={(event) => patchEmail("management", event.target.value)}
            />
            <TextField
              label="Presse"
              type="email"
              value={draft.emails.press}
              onChange={(event) => patchEmail("press", event.target.value)}
            />
          </div>
        </Card>

        <Card
          title="Spotify"
          description="L'identifiant sert au lecteur intégré et au bouton « Ouvrir dans Spotify »."
        >
          <div className="grid gap-4">
            <TextField
              label="Identifiant artiste Spotify"
              hint="La partie après /artist/ dans l'URL Spotify."
              value={draft.spotifyArtistId}
              onChange={(event) => patch({ spotifyArtistId: event.target.value })}
            />
            <TextField
              label="URL du lecteur intégré"
              hint="Depuis Spotify → Partager → Intégrer → copier l'URL src de l'iframe."
              value={draft.spotifyEmbed}
              onChange={(event) => patch({ spotifyEmbed: event.target.value })}
            />
          </div>
        </Card>

        <Card
          title="Dons"
          description="L’appel au don apparaîtra sur la page Contact dès qu’un lien sécurisé sera renseigné."
        >
          <TextField
            label="Lien pour faire un don"
            type="url"
            placeholder="https://…"
            value={draft.donationUrl}
            onChange={(event) => patch({ donationUrl: event.target.value })}
          />
        </Card>

        <Card
          title="Réseaux sociaux"
          description="Ces liens apparaissent dans le menu, le pied de page et la page contact."
          actions={
            <AddButton
              onClick={() =>
                patch({ social: [...draft.social, { label: "", href: "" }] })
              }
            >
              Ajouter un réseau
            </AddButton>
          }
        >
          {draft.social.length === 0 ? (
            <EmptyState>Aucun réseau pour le moment.</EmptyState>
          ) : (
            <div className="space-y-3">
              {draft.social.map((link, index) => (
                <div key={index} className="flex flex-wrap items-end gap-3">
                  <TextField
                    label="Nom"
                    className="min-w-[10rem] flex-1"
                    value={link.label}
                    onChange={(event) => {
                      const social = draft.social.slice();
                      social[index] = { ...link, label: event.target.value };
                      patch({ social });
                    }}
                  />
                  <TextField
                    label="Lien"
                    className="min-w-[16rem] flex-[2]"
                    value={link.href}
                    placeholder="https://…"
                    onChange={(event) => {
                      const social = draft.social.slice();
                      social[index] = { ...link, href: event.target.value };
                      patch({ social });
                    }}
                  />
                  <div className="pb-1">
                    <RowActions
                      onUp={() => moveSocial(index, index - 1)}
                      onDown={() => moveSocial(index, index + 1)}
                      onRemove={() =>
                        patch({
                          social: draft.social.filter((_, i) => i !== index),
                        })
                      }
                      disableUp={index === 0}
                      disableDown={index === draft.social.length - 1}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <SaveBar
        pending={pending}
        status={status}
        onSave={() => run(() => saveArtist(draft), () => setBaseline(draft))}
        onReset={() => setDraft(structuredClone(baseline))}
      />
    </div>
  );
}
