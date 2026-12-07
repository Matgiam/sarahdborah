# Sarah Dborah — site officiel

Site bilingue (FR/EN) de l'artiste Sarah Dborah, avec un espace
d'administration complet pour gérer tout le contenu sans toucher au code.

**Stack :** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4,
GSAP + Lenis pour les animations, **Supabase** pour l'authentification, la base
de données et le stockage des médias.

---

## 1. Lancer le site en local

```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs (voir §2)
npm run dev
```

Ouvrir http://localhost:3000 — `/` redirige vers `/fr` ou `/en` selon la langue
du navigateur.

Sans variables Supabase, le site fonctionne quand même : il affiche le contenu
par défaut codé dans `src/lib/content.ts` et `src/lib/dictionaries.ts`.

---

## 2. Configurer Supabase

1. Créer un projet sur [supabase.com](https://supabase.com).
2. Dans **SQL Editor**, exécuter le contenu de [`supabase/schema.sql`](supabase/schema.sql).
   Cela crée :
   - la table `site_content` (tout le contenu du site, en un document JSON) ;
   - la table `admins` (les comptes autorisés) ;
   - les politiques RLS (lecture publique, écriture réservée aux admins) ;
   - le bucket Storage public `media` pour les photos et les audios.
3. Dans **Authentication → Users → Add user**, créer le compte de l'artiste
   (email + mot de passe, cocher « Auto Confirm User »).
4. Autoriser ce compte :
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'sarah@example.com'
   on conflict (user_id) do nothing;
   ```
   (ou renseigner `ADMIN_EMAILS` dans `.env.local`).
5. Renseigner `.env.local` :

   | Variable | Où la trouver |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Project Settings → API → Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable key (`sb_publishable_…`) — ou l'ancienne clé anon |
   | `SUPABASE_SERVICE_ROLE_KEY` | Secret key (`sb_secret_…`) — ou l'ancienne service_role (secret) |
   | `SUPABASE_MEDIA_BUCKET` | `media` (valeur par défaut) |
   | `ADMIN_EMAILS` | emails autorisés, séparés par des virgules |
   | `NEXT_PUBLIC_SITE_URL` | `https://www.sarahdborah.com` en production |

6. Redémarrer `npm run dev`, puis se connecter sur **http://localhost:3000/admin**.

### Vérifier la connexion à Supabase

```bash
node --env-file=.env.local scripts/check-supabase.mjs
```

Le script affiche l'état de la table `site_content`, de la table `admins`, des
comptes Auth et du bucket média. Utile après un changement de clés.

> La clé `service_role` est secrète et reste côté serveur. Elle permet les
> uploads et les écritures sans dépendre des politiques RLS. Sans elle, tout
> fonctionne via les politiques RLS installées par le schéma SQL.

---

## 3. Utiliser l'administration

Adresse : **`/admin`** (redirection automatique vers `/admin/login`).

| Page | Ce que l'on peut modifier |
| --- | --- |
| Tableau de bord | Vue d'ensemble et raccourcis |
| Textes du site | **Tous les mots** du site, en français et en anglais |
| L'artiste & réseaux | Nom, emails, Spotify, réseaux sociaux |
| Musique | Sorties, pochettes, pistes, extraits audio, liens d'écoute |
| Vidéos | Clips YouTube, titres, descriptions |
| Photos | Galerie, descriptions (alt) et crédits |
| Concerts | Dates à venir et archives (le tri est automatique) |
| Biographie | Frise chronologique et inspirations |
| Images des pages | Grandes images de l'accueil, bio, concerts, contact |
| Mot de passe | Changement du mot de passe du compte |

Chaque enregistrement met immédiatement à jour les pages publiques
(`revalidatePath`), sans redéploiement.

### Uploads

Les images (JPG, PNG, WebP, AVIF — 10 Mo max) et les audios (MP3, WAV, OGG,
M4A — 24 Mo max) sont envoyés dans le bucket `media`. Les URL publiques sont
automatiquement ajoutées à `next.config.ts` via l'hôte Supabase.

---

## 4. Structure du projet

```
src/
  app/
    (site)/[lang]/       pages publiques (/fr, /en)
      page.tsx           accueil
      bio/ music/ video/ gallery/ shows/ contact/
      layout.tsx         coquille publique (html/body, header, footer)
      template.tsx       fondu entre les routes
    (admin)/
      layout.tsx         coquille admin (html/body)
      admin/
        login/           connexion
        (protected)/     espace connecté + garde d'accès
        actions.ts       Server Actions (auth + enregistrement)
    icon.png, robots.ts, sitemap.ts
  components/
    admin/               éditeurs du CMS
    motion/              primitives GSAP
    site/ home/ bio/ gallery/ contact/
  lib/
    content.ts           contenu par défaut (avant toute édition)
    dictionaries.ts      textes par défaut FR/EN
    cms.ts               lecture/écriture du contenu (Supabase + fusion)
    cms-types.ts         type SiteContent
    auth.ts              session et droits admin
    schema.ts / seo.ts   SEO et données structurées
    supabase/            clients navigateur/serveur/proxy
  proxy.ts               langue + protection de /admin
supabase/schema.sql      schéma SQL à exécuter une fois
```

### Comment le contenu est stocké

Tout le contenu éditable est un seul document JSON dans
`public.site_content` (ligne `main`). Les valeurs par défaut de
`content.ts` et `dictionaries.ts` servent de socle : le document enregistré
est fusionné par-dessus, donc les nouveaux champs ajoutés au code continuent
de fonctionner.

---

## 5. Déploiement sur Vercel

Le projet est prêt pour Vercel :

1. Importer le dépôt sur [vercel.com/new](https://vercel.com/new) (ou
   `npx vercel --prod`).
2. Ajouter les variables d'environnement du §2 dans le projet Vercel.
3. Déployer. Les pages publiques sont regénérées à chaque enregistrement
   effectué depuis `/admin`.

---

## 6. Notes

- Le formulaire de contact n'a pas de backend : il compose un `mailto:` et
  ouvre le logiciel de messagerie du visiteur.
- Les vidéos YouTube utilisent une façade « clic pour charger » : aucun script
  tiers ne s'exécute avant la lecture.
- Toutes les animations sont désactivées pour les visiteurs qui ont
  `prefers-reduced-motion: reduce`.
- `/admin` est exclu de l'indexation (`robots: noindex`).

---

## Crédits

Photographie : Olivia Droeshaut & Yves Dethier (DYOD), Loudie Leroy.
