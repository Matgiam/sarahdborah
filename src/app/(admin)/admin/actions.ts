"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin, isAdminUser } from "@/lib/auth";
import {
  dateLabelFromIso,
  newId,
  safeHref,
  safeMediaUrl,
  slugify,
  youtubeId,
} from "@/lib/admin-utils";
import type {
  Artist,
  Dictionary,
  Milestone,
  Photo,
  Release,
  Show,
  SiteImages,
  SiteImage,
  Video,
} from "@/lib/cms";
import { siteImageKeys } from "@/lib/content";
import type { I18nText, Locale } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n";
import type { ActionResult } from "@/lib/cms-types";
import {
  isSupabaseConfigured,
  mediaBucket,
} from "@/lib/supabase/config";
import {
  createSupabaseServerClient,
  createSupabaseWriteClient,
} from "@/lib/supabase/server";
import { updateSiteContent } from "@/lib/cms";

export type LoginState = { error?: string } | undefined;
export type UploadResult =
  | { ok: true; url: string; width?: number; height?: number }
  | { ok: false; error: string };

/* ------------------------------------------------------------------ */
/*  Auth                                                               */
/* ------------------------------------------------------------------ */

function safeNextPath(value: FormDataEntryValue | null): string {
  const next = typeof value === "string" ? value : "";
  if (next.startsWith("/admin") && !next.startsWith("//")) return next;
  return "/admin";
}

export async function signIn(
  _state: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!isSupabaseConfigured) {
    return { error: "Supabase n'est pas encore configuré sur ce site." };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email.includes("@") || password.length < 1) {
    return { error: "Email ou mot de passe manquant." };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "Email ou mot de passe incorrect." };
  }

  if (!(await isAdminUser())) {
    await supabase.auth.signOut();
    return {
      error:
        "Ce compte est bien créé, mais il n'a pas les droits d'administration.",
    };
  }

  redirect(safeNextPath(formData.get("next")));
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function changePassword(
  _state: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await requireAdmin();
    const password = String(formData.get("password") ?? "");
    const confirmation = String(formData.get("confirmation") ?? "");

    if (password.length < 8) {
      return {
        ok: false,
        error: "Choisissez un mot de passe d'au moins 8 caractères.",
      };
    }
    if (password !== confirmation) {
      return { ok: false, error: "Les deux mots de passe ne correspondent pas." };
    }

    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Validation helpers                                                 */
/* ------------------------------------------------------------------ */

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Une erreur est survenue.";
}

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function positiveNumber(value: unknown, fallback: number): number {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

function i18n(value: unknown, fallback: I18nText = { fr: "", en: "" }): I18nText {
  if (!value || typeof value !== "object") return { ...fallback };
  const record = value as Record<string, unknown>;
  return {
    fr: text(record.fr, fallback.fr),
    en: text(record.en, fallback.en),
  };
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function uniqueSlug(base: string, used: Set<string>): string {
  let candidate = base || newId();
  let index = 2;
  while (used.has(candidate)) {
    candidate = `${base}-${index}`;
    index += 1;
  }
  used.add(candidate);
  return candidate;
}

function revalidateSite() {
  // Refresh public pages.
  revalidatePath("/fr", "layout");
  revalidatePath("/en", "layout");
  // Refresh admin pages so editors always see the just-saved content when
  // navigating or after a router.refresh() on the client.
  revalidatePath("/admin", "layout");
}

async function adminUserId(): Promise<string> {
  const user = await requireAdmin();
  return user.id;
}

/* ------------------------------------------------------------------ */
/*  Textes (dictionnaires FR / EN)                                     */
/* ------------------------------------------------------------------ */

export async function saveDictionary(
  locale: string,
  dict: unknown,
): Promise<ActionResult> {
  try {
    if (!isLocale(locale)) {
      return { ok: false, error: "Langue inconnue." };
    }
    if (!dict || typeof dict !== "object" || Array.isArray(dict)) {
      return { ok: false, error: "Contenu invalide." };
    }

    const userId = await adminUserId();
    await updateSiteContent((draft) => {
      draft.dict[locale as Locale] = dict as Dictionary;
    }, userId);

    revalidateSite();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Artiste, réseaux et plateformes                                    */
/* ------------------------------------------------------------------ */

export async function saveArtist(input: unknown): Promise<ActionResult> {
  try {
    if (!input || typeof input !== "object") {
      return { ok: false, error: "Informations invalides." };
    }

    const raw = input as Record<string, unknown>;
    const emailsRaw =
      raw.emails && typeof raw.emails === "object"
        ? (raw.emails as Record<string, unknown>)
        : {};
    const booking = text(emailsRaw.booking).trim();
    const management = text(emailsRaw.management).trim() || booking;
    const press = text(emailsRaw.press).trim() || booking;

    if (!booking.includes("@")) {
      return { ok: false, error: "L'email de booking est invalide." };
    }

    const social = list(raw.social)
      .map((item) => {
        const record = (item ?? {}) as Record<string, unknown>;
        return {
          label: text(record.label).trim(),
          href: safeHref(text(record.href)),
        };
      })
      .filter((item) => item.label && item.href);

    const clean: Artist = {
      name: text(raw.name, "Sarah Dborah").trim() || "Sarah Dborah",
      origin: text(raw.origin).trim(),
      emails: {
        booking,
        management: management.includes("@") ? management : booking,
        press: press.includes("@") ? press : booking,
      },
      social,
      spotifyArtistId: text(raw.spotifyArtistId).trim(),
      spotifyEmbed: safeHref(text(raw.spotifyEmbed)),
    };

    const userId = await adminUserId();
    await updateSiteContent((draft) => {
      draft.artist = clean;
    }, userId);

    revalidateSite();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Musique                                                            */
/* ------------------------------------------------------------------ */

export async function saveReleases(input: unknown): Promise<ActionResult> {
  try {
    const used = new Set<string>();
    const clean: Release[] = list(input)
      .map((item) => {
        const raw = (item ?? {}) as Record<string, unknown>;
        const title = text(raw.title).trim();
        const slug = uniqueSlug(
          slugify(text(raw.slug)) || slugify(title),
          used,
        );
        return {
          slug,
          title,
          year: text(raw.year).trim(),
          kind: i18n(raw.kind, { fr: "Single", en: "Single" }),
          blurb: i18n(raw.blurb),
          tracks: list(raw.tracks)
            .map((track) => text(track).trim())
            .filter(Boolean),
          link: safeHref(text(raw.link)) || undefined,
          audio: safeMediaUrl(text(raw.audio)) || undefined,
          cover:
            safeMediaUrl(text(raw.cover)) ||
            "/images/prends-toute-la-place.jpg",
          coverSize: positiveNumber(raw.coverSize, 1200),
          artwork: text(raw.artwork).trim() || slug,
        };
      })
      .filter((release) => release.title);

    const userId = await adminUserId();
    await updateSiteContent((draft) => {
      draft.releases = clean;
    }, userId);

    revalidateSite();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Vidéos                                                             */
/* ------------------------------------------------------------------ */

export async function saveVideos(input: unknown): Promise<ActionResult> {
  try {
    const clean: Video[] = list(input)
      .map((item) => {
        const raw = (item ?? {}) as Record<string, unknown>;
        return {
          id: youtubeId(text(raw.id)).trim(),
          title: text(raw.title).trim(),
          kind: i18n(raw.kind, { fr: "Clip officiel", en: "Official video" }),
          uploadDate: text(raw.uploadDate).trim() || new Date().toISOString(),
          description: i18n(raw.description),
        };
      })
      .filter((video) => video.id);

    const userId = await adminUserId();
    await updateSiteContent((draft) => {
      draft.videos = clean;
    }, userId);

    revalidateSite();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Photos                                                             */
/* ------------------------------------------------------------------ */

export async function savePhotos(input: unknown): Promise<ActionResult> {
  try {
    const clean: Photo[] = list(input)
      .map((item) => {
        const raw = (item ?? {}) as Record<string, unknown>;
        return {
          src: safeMediaUrl(text(raw.src)),
          width: positiveNumber(raw.width, 1600),
          height: positiveNumber(raw.height, 1600),
          alt: i18n(raw.alt),
          credit: text(raw.credit).trim() || undefined,
        };
      })
      .filter((photo) => photo.src);

    const userId = await adminUserId();
    await updateSiteContent((draft) => {
      draft.photos = clean;
    }, userId);

    revalidateSite();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Concerts                                                           */
/* ------------------------------------------------------------------ */

export async function saveShows(input: unknown): Promise<ActionResult> {
  try {
    const clean: Show[] = list(input)
      .map((item) => {
        const raw = (item ?? {}) as Record<string, unknown>;
        const dateValue = text(raw.date).trim();
        const date = /^\d{4}-\d{2}-\d{2}$/.test(dateValue) ? dateValue : null;
        const dateLabel = i18n(raw.dateLabel);
        if (date && !dateLabel.fr && !dateLabel.en) {
          dateLabel.fr = dateLabelFromIso(date, "fr");
          dateLabel.en = dateLabelFromIso(date, "en");
        }
        return {
          date,
          dateLabel,
          venue: text(raw.venue).trim(),
          city: text(raw.city).trim(),
          time: text(raw.time).trim() || undefined,
        };
      })
      .filter((show) => show.venue || show.city);

    const userId = await adminUserId();
    await updateSiteContent((draft) => {
      draft.shows = clean;
    }, userId);

    revalidateSite();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Biographie                                                         */
/* ------------------------------------------------------------------ */

export async function saveBiography(
  timelineInput: unknown,
  influencesInput: unknown,
): Promise<ActionResult> {
  try {
    const timeline: Milestone[] = list(timelineInput)
      .map((item) => {
        const raw = (item ?? {}) as Record<string, unknown>;
        return {
          year: text(raw.year).trim(),
          title: i18n(raw.title),
          body: i18n(raw.body),
        };
      })
      .filter((item) => item.title.fr || item.title.en || item.body.fr || item.body.en);

    const influences = list(influencesInput)
      .map((item) => text(item).trim())
      .filter(Boolean);

    const userId = await adminUserId();
    await updateSiteContent((draft) => {
      draft.timeline = timeline;
      draft.influences = influences;
    }, userId);

    revalidateSite();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Images de pages                                                    */
/* ------------------------------------------------------------------ */

const IMAGE_LABELS: Record<string, string> = {
  hero: "accueil",
  about: "section « L'artiste »",
  liveBand: "bandeau live",
  bio: "biographie",
  shows: "concerts",
  contact: "contact",
};

export async function saveImages(input: unknown): Promise<ActionResult> {
  try {
    if (!input || typeof input !== "object") {
      return { ok: false, error: "Images invalides." };
    }

    const raw = input as Record<string, unknown>;
    const images = {} as SiteImages;

    for (const key of siteImageKeys) {
      const item = (raw[key] ?? {}) as Record<string, unknown>;
      const src = safeMediaUrl(text(item.src));
      if (!src) {
        return {
          ok: false,
          error: `Ajoutez une image pour la section « ${
            IMAGE_LABELS[key] ?? key
          } » avant d'enregistrer.`,
        };
      }
      const image: SiteImage = {
        src,
        width: positiveNumber(item.width, 1200),
        height: positiveNumber(item.height, 1200),
        alt: i18n(item.alt),
      };
      images[key] = image;
    }

    const userId = await adminUserId();
    await updateSiteContent((draft) => {
      draft.images = images;
    }, userId);

    revalidateSite();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

/* ------------------------------------------------------------------ */
/*  Uploads (images et audio)                                          */
/* ------------------------------------------------------------------ */

const IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const AUDIO_TYPES = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/mp4",
  "audio/x-m4a",
]);

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "audio/mpeg": "mp3",
  "audio/mp3": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/ogg": "ogg",
  "audio/mp4": "m4a",
  "audio/x-m4a": "m4a",
};

export async function uploadMedia(formData: FormData): Promise<UploadResult> {
  try {
    await requireAdmin();

    const kind = text(formData.get("kind"), "image");
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) {
      return { ok: false, error: "Aucun fichier sélectionné." };
    }

    const isImage = kind === "image" && IMAGE_TYPES.has(file.type);
    const isAudio = kind === "audio" && AUDIO_TYPES.has(file.type);

    if (!isImage && !isAudio) {
      return {
        ok: false,
        error: "Format non accepté. Utilisez JPG, PNG, WebP, AVIF, MP3, WAV ou OGG.",
      };
    }

    const maxSize = isAudio ? 24 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return {
        ok: false,
        error: isAudio
          ? "Le fichier audio dépasse 24 Mo."
          : "L'image dépasse 10 Mo.",
      };
    }

    const extension = EXTENSIONS[file.type] ?? (isAudio ? "mp3" : "jpg");
    const folderInput = text(formData.get("folder"), "uploads");
    const folder = /^[a-z0-9-]+$/i.test(folderInput) ? folderInput : "uploads";
    const path = `${folder}/${Date.now()}-${newId()}.${extension}`;

    const supabase = await createSupabaseWriteClient();
    const { error } = await supabase.storage
      .from(mediaBucket)
      .upload(path, file, {
        contentType: file.type,
        cacheControl: "31536000",
        upsert: false,
      });

    if (error) {
      return {
        ok: false,
        error: `Upload impossible : ${error.message}. Vérifiez que le bucket « ${mediaBucket} » existe.`,
      };
    }

    const { data } = supabase.storage.from(mediaBucket).getPublicUrl(path);
    const width = isImage ? positiveNumber(formData.get("width"), 1600) : undefined;
    const height = isImage ? positiveNumber(formData.get("height"), 1600) : undefined;

    return { ok: true, url: data.publicUrl, width, height };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}
