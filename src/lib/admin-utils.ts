/* Helpers shared by the admin editors (client and server). */

export type Path = (string | number)[];

export function getIn<T = unknown>(value: unknown, path: Path): T {
  return path.reduce<unknown>((current, key) => {
    if (current === null || current === undefined) return undefined;
    return (current as Record<string | number, unknown>)[key];
  }, value) as T;
}

export function setIn<T>(value: T, path: Path, next: unknown): T {
  if (path.length === 0) return next as T;

  const [head, ...rest] = path;

  if (Array.isArray(value)) {
    const copy = value.slice();
    copy[head as number] = setIn(copy[head as number], rest, next);
    return copy as T;
  }

  const record = { ...(value as Record<string | number, unknown>) };
  record[head] = setIn(record[head], rest, next);
  return record as T;
}

export function removeIn<T>(value: T, path: Path): T {
  if (path.length === 0) return value;

  const [head, ...rest] = path;

  if (Array.isArray(value)) {
    if (rest.length === 0) {
      const copy = value.slice();
      copy.splice(head as number, 1);
      return copy as T;
    }
    const copy = value.slice();
    copy[head as number] = removeIn(copy[head as number], rest);
    return copy as T;
  }

  const record = { ...(value as Record<string | number, unknown>) };
  if (rest.length === 0) {
    delete record[head];
  } else {
    record[head] = removeIn(record[head], rest);
  }
  return record as T;
}

/** A blank copy that keeps the shape of an object, used by “Ajouter”. */
export function blankLike<T>(value: T): T {
  if (typeof value === "string") return "" as T;
  if (typeof value === "number") return 0 as T;
  if (typeof value === "boolean") return false as T;
  if (Array.isArray(value)) return [] as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [
        key,
        blankLike(item),
      ]),
    ) as T;
  }
  return value;
}

const LABELS: Record<string, string> = {
  nav: "Navigation",
  common: "Libellés communs",
  bio: "Biographie",
  music: "Musique",
  gallery: "Photos",
  video: "Vidéos",
  shows: "Concerts",
  contact: "Contact",
  footer: "Pied de page",
  meta: "SEO & métadonnées",
  eyebrow: "Surtitre",
  title: "Titre",
  subtitle: "Sous-titre",
  tagline: "Accroche",
  before: "Début de phrase",
  accent: "Mot accentué",
  after: "Fin de phrase",
  lede: "Introduction",
  quote: "Citation",
  facts: "Chiffres clés",
  label: "Libellé",
  value: "Valeur",
  aboutEyebrow: "Surtitre — L'artiste",
  aboutTitle: "Titre — L'artiste",
  aboutBody: "Texte — L'artiste",
  releasesEyebrow: "Surtitre — Musique",
  releasesTitle: "Titre — Musique",
  showsEyebrow: "Surtitre — Concerts",
  showsTitle: "Titre — Concerts",
  showsBody: "Texte — Concerts",
  videoEyebrow: "Surtitre — Vidéos",
  videoTitle: "Titre — Vidéos",
  ctaTitle: "Titre — Appel à l'action",
  ctaBody: "Texte — Appel à l'action",
  ctaAction: "Bouton — Appel à l'action",
  intro: "Paragraphes d'introduction",
  timelineEyebrow: "Surtitre — Parcours",
  timelineTitle: "Titre — Parcours",
  influencesEyebrow: "Surtitre — Inspirations",
  influencesTitle: "Titre — Inspirations",
  influencesBody: "Texte — Inspirations",
  pressEyebrow: "Surtitre — Presse",
  pressTitle: "Titre — Presse",
  pressBody: "Texte — Presse",
  pressAction: "Bouton — Presse",
  tracksLabel: "Libellé — Extraits",
  listenEyebrow: "Surtitre — Écoute",
  listenTitle: "Titre — Écoute",
  listenBody: "Texte — Écoute",
  openSpotify: "Bouton — Spotify",
  noLink: "Texte — Bientôt disponible",
  open: "Bouton — Agrandir",
  prev: "Bouton — Photo précédente",
  next: "Bouton — Photo suivante",
  closeLightbox: "Bouton — Fermer la visionneuse",
  channel: "Bouton — Chaîne YouTube",
  upcoming: "Titre — À venir",
  past: "Titre — Déjà joué",
  none: "Texte — Aucune date",
  noneBody: "Texte — Aucune date (détail)",
  noneAction: "Bouton — Aucune date",
  archiveNote: "Texte — Archive",
  booking: "Booking",
  management: "Management",
  press: "Presse",
  bookingBody: "Texte — Booking",
  managementBody: "Texte — Management",
  followEyebrow: "Surtitre — Réseaux",
  followTitle: "Titre — Réseaux",
  form: "Formulaire de contact",
  subject: "Objet",
  subjectOptions: "Options d'objet",
  message: "Message",
  send: "Bouton — Envoyer",
  required: "Message — Champs requis",
  name: "Nom",
  email: "E-mail",
  follow: "Suivre",
  rights: "Droits réservés",
  credits: "Crédits",
  top: "Haut de page",
  description: "Description",
  menu: "Menu",
  close: "Fermer",
  skip: "Aller au contenu",
  home: "Accueil",
  seeAll: "Voir tout",
  seeDates: "Voir les dates",
  seePhotos: "Voir les photos",
  seeVideos: "Voir les vidéos",
  readBio: "Découvrir son histoire",
  listen: "Écouter",
  listenOn: "Écouter sur Spotify",
  watch: "Regarder",
  back: "Retour",
  playVideo: "Lire la vidéo",
  photoCredit: "Crédit photo",
  scroll: "Faites défiler",
};

export function humanize(key: string): string {
  if (LABELS[key]) return LABELS[key];

  const spaced = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim();

  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

const LONG_KEYS = new Set([
  "body",
  "lede",
  "quote",
  "description",
  "blurb",
  "intro",
  "subtitle",
  "aboutBody",
  "showsBody",
  "influencesBody",
  "pressBody",
  "listenBody",
  "ctaBody",
  "noneBody",
  "tagline",
  "message",
  "credits",
  "archiveNote",
  "bookingBody",
  "managementBody",
]);

export function isLongField(key: string, value: string): boolean {
  return LONG_KEYS.has(key) || value.length > 120;
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Accepts a full YouTube URL or a bare video id. */
export function youtubeId(value: string): string {
  const input = value.trim();
  if (!input) return "";

  const patterns = [
    /(?:youtube\.com\/watch\?[^#]*v=)([A-Za-z0-9_-]{11})/,
    /(?:youtu\.be\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = input.match(pattern);
    if (match) return match[1];
  }

  return /^[A-Za-z0-9_-]{11}$/.test(input) ? input : input;
}

export function dateLabelFromIso(value: string, locale: "fr" | "en"): string {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-BE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Allows http(s) links and mailto, plus site-relative paths. */
export function safeHref(value: string, allowMailto = true): string {
  const href = value.trim();
  if (!href) return "";
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  if (allowMailto && href.toLowerCase().startsWith("mailto:")) return href;

  try {
    const url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") return href;
  } catch {
    return "";
  }

  return "";
}

/** Allows Supabase/HTTPS media URLs and local /images paths. */
export function safeMediaUrl(value: string): string {
  return safeHref(value, false);
}

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
