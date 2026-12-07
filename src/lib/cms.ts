import "server-only";

import { cache } from "react";

import {
  artist,
  defaultImages,
  influences,
  photos,
  releases,
  shows,
  timeline,
  videos,
  type Artist,
  type Milestone,
  type Photo,
  type Release,
  type Show,
  type SiteImage,
  type SiteImages,
  type Video,
} from "./content";
import type { SiteContent } from "./cms-types";
import { dictionaries } from "./dictionaries";
import type { Dictionary } from "./dictionaries";
import type { Locale } from "./i18n";
import { createPublicClient } from "./supabase/public";
import { createSupabaseWriteClient } from "./supabase/server";

const TABLE = "site_content";
const ROW_ID = "main";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/** The site's original content, used until the artist saves something. */
export function getDefaultContent(): SiteContent {
  return {
    dict: clone(dictionaries),
    artist: clone(artist),
    releases: clone(releases),
    videos: clone(videos),
    photos: clone(photos),
    shows: clone(shows),
    timeline: clone(timeline),
    influences: clone(influences),
    images: clone(defaultImages),
  };
}

/**
 * Merges a saved document over the defaults. Objects are merged key by key
 * (so new fields keep working), while arrays and primitives replace.
 */
function mergeValue<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) {
    return (Array.isArray(saved) ? saved : base) as T;
  }

  if (base !== null && typeof base === "object") {
    if (saved === null || typeof saved !== "object" || Array.isArray(saved)) {
      return base;
    }

    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(base as Record<string, unknown>)) {
      result[key] = mergeValue(value, (saved as Record<string, unknown>)[key]);
    }
    return result as T;
  }

  return saved === undefined || saved === null ? base : (saved as T);
}

export function mergeSiteContent(saved: unknown): SiteContent {
  return mergeValue(getDefaultContent(), saved);
}

/**
 * Public content, read with the anon key. `cache` de-duplicates the query
 * between the layout, the page and generateMetadata during one request.
 */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  const supabase = createPublicClient();
  if (!supabase) return getDefaultContent();

  try {
    const { data, error } = (await supabase
      .from(TABLE)
      .select("data")
      .eq("id", ROW_ID)
      .maybeSingle()) as {
      data: { data?: unknown } | null;
      error: { message?: string } | null;
    };

    if (error || !data?.data) return getDefaultContent();
    return mergeSiteContent(data.data);
  } catch {
    // A Supabase hiccup must never take the public site down.
    return getDefaultContent();
  }
});

/** Uncached read used by Server Actions so they always see the latest save. */
export async function readStoredContent(): Promise<SiteContent> {
  const supabase = await createSupabaseWriteClient();
  const { data, error } = (await supabase
    .from(TABLE)
    .select("data")
    .eq("id", ROW_ID)
    .maybeSingle()) as {
    data: { data?: unknown } | null;
    error: { message?: string } | null;
  };

  if (error) throw new Error(error.message);
  return data?.data ? mergeSiteContent(data.data) : getDefaultContent();
}

async function saveSiteContent(next: SiteContent, userId: string) {
  const supabase = await createSupabaseWriteClient();
  const { error } = await supabase.from(TABLE).upsert(
    {
      id: ROW_ID,
      data: next,
      updated_at: new Date().toISOString(),
      updated_by: userId,
    },
    { onConflict: "id" },
  );

  if (error) throw new Error(error.message);
}

/**
 * Applies a mutation to the freshest stored document. Only one person
 * administrates the site, so last-write-wins is the right model here.
 */
export async function updateSiteContent(
  mutator: (draft: SiteContent) => void | Promise<void>,
  userId: string,
): Promise<SiteContent> {
  const current = await readStoredContent();
  const draft = clone(current);
  await mutator(draft);
  await saveSiteContent(draft, userId);
  return draft;
}

/* Re-exported for the admin editors, so they never import defaults inline. */
export type {
  Artist,
  Dictionary,
  Locale,
  Milestone,
  Photo,
  Release,
  Show,
  SiteImage,
  SiteImages,
  Video,
};
