import type { Metadata } from "next";
import Link from "next/link";

import { getSiteContent } from "@/lib/cms";
import { hasServiceRoleKey } from "@/lib/auth";
import { isSupabaseConfigured, mediaBucket } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "Tableau de bord" };

const shortcuts = [
  { href: "/admin/text", label: "Modifier les textes", hint: "Tous les mots du site, en français et en anglais." },
  { href: "/admin/music", label: "Ajouter une chanson", hint: "Pochettes, extraits audio et liens d'écoute." },
  { href: "/admin/photos", label: "Ajouter des photos", hint: "Galerie et crédits photo." },
  { href: "/admin/videos", label: "Ajouter une vidéo", hint: "Clips YouTube et audios officiels." },
  { href: "/admin/shows", label: "Mettre à jour les dates", hint: "Concerts à venir et archives." },
  { href: "/admin/images", label: "Changer les grandes images", hint: "Accueil, bio, concerts et contact." },
];

export default async function AdminDashboard() {
  const content = await getSiteContent();

  const stats = [
    { label: "Chansons", value: content.releases.length },
    { label: "Vidéos", value: content.videos.length },
    { label: "Photos", value: content.photos.length },
    { label: "Dates", value: content.shows.length },
    { label: "Étapes bio", value: content.timeline.length },
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-clay uppercase">
          Bonjour
        </p>
        <h1 className="font-display mt-2 text-3xl leading-tight tracking-[-0.02em] sm:text-4xl">
          Tout le site se gère ici.
        </h1>
        <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
          Le plus simple : ouvrez le site et cliquez directement sur les textes
          ou les images à changer, puis sur « Enregistrer ».
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/fr?edit=1"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.72rem] font-semibold tracking-[0.14em] text-cream uppercase transition-colors hover:bg-terracotta"
          >
            Modifier le site — Français
          </Link>
          <Link
            href="/en?edit=1"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-[0.72rem] font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-terracotta hover:text-terracotta"
          >
            Modifier le site — English
          </Link>
        </div>
      </header>

      {(!isSupabaseConfigured || !hasServiceRoleKey()) && (
        <div className="rounded-[0.35rem] border border-terracotta/30 bg-terracotta/5 px-5 py-4 text-[0.85rem] leading-relaxed text-ink-2">
          <p className="font-semibold text-terracotta">Configuration à vérifier</p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            {!isSupabaseConfigured && (
              <li>
                Les variables Supabase ne sont pas définies : le site affiche le
                contenu par défaut et la connexion est désactivée.
              </li>
            )}
            {!hasServiceRoleKey() && (
              <li>
                <code>SUPABASE_SERVICE_ROLE_KEY</code> est absent. Les
                enregistrements fonctionnent via les règles RLS, mais les uploads
                peuvent être refusés si les politiques du bucket ne sont pas
                installées.
              </li>
            )}
          </ul>
          <p className="mt-2 text-ink-3">
            Bucket média attendu : <code>{mediaBucket}</code>. Voir le README.
          </p>
        </div>
      )}

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[0.3rem] border border-ink/10 bg-paper px-4 py-4"
          >
            <p className="font-display text-3xl leading-none">{stat.value}</p>
            <p className="mt-2 text-[0.68rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-3 text-[0.7rem] font-semibold tracking-[0.16em] text-ink-3 uppercase">
          Raccourcis
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {shortcuts.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-[0.3rem] border border-ink/10 bg-paper p-5 transition-colors hover:border-terracotta/40"
            >
              <p className="font-display text-lg leading-tight group-hover:text-terracotta">
                {item.label}
              </p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-3">
                {item.hint}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
