"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Tableau de bord" },
  { href: "/admin/text", label: "Textes du site" },
  { href: "/admin/artist", label: "L'artiste & réseaux" },
  { href: "/admin/music", label: "Musique" },
  { href: "/admin/videos", label: "Vidéos" },
  { href: "/admin/photos", label: "Photos" },
  { href: "/admin/shows", label: "Concerts" },
  { href: "/admin/bio", label: "Biographie" },
  { href: "/admin/images", label: "Images des pages" },
  { href: "/admin/account", label: "Mot de passe" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Administration" className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:pb-0">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`shrink-0 rounded-[0.25rem] px-3.5 py-2.5 text-[0.82rem] font-medium transition-colors ${
              active
                ? "bg-ink text-cream"
                : "text-ink-2 hover:bg-cream-2 hover:text-ink"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
