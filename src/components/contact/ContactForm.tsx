"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import type { Artist } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import EditableText from "@/components/inline/EditableText";

type Topic = "booking" | "press" | "other";

/**
 * There is no backend behind this site, so the form composes a mailto:
 * instead of pretending to submit. The copy says so explicitly.
 */
export default function ContactForm({
  dict,
  artist,
  lang,
}: {
  dict: Dictionary;
  artist: Artist;
  lang: Locale;
}) {
  /** Each topic goes to the address that actually handles it. */
  const recipients: Record<Topic, string> = {
    booking: artist.emails.booking,
    press: artist.emails.press,
    other: artist.emails.management,
  };

  const f = dict.contact.form;
  const [topic, setTopic] = useState<Topic>("booking");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(true);
      return;
    }
    setError(false);

    const subject = `${f.subjectOptions[topic]} — ${name}`;
    const body = `${message}\n\n—\n${name}\n${email}`;
    window.location.href = `mailto:${recipients[topic]}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "w-full rounded-[0.2rem] border border-ink/15 bg-paper px-4 py-3.5 text-[0.95rem] text-ink transition-colors duration-300 placeholder:text-ink-3/70 focus:border-terracotta focus:outline-none";
  const formPath = ["dict", lang, "contact", "form"] as const;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <EditableText
            path={[...formPath, "name"]}
            value={f.name}
            as="span"
            className="eyebrow mb-2.5 block"
            label="Champ — Nom"
          />
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </label>

        <label className="block">
          <EditableText
            path={[...formPath, "email"]}
            value={f.email}
            as="span"
            className="eyebrow mb-2.5 block"
            label="Champ — E-mail"
          />
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
          />
        </label>
      </div>

      <fieldset>
        <EditableText
          path={[...formPath, "subject"]}
          value={f.subject}
          as="legend"
          className="eyebrow mb-2.5"
          label="Champ — Objet"
        />
        <div className="flex flex-wrap gap-2.5">
          {(Object.keys(recipients) as Topic[]).map((key) => (
            <label key={key} className="cursor-pointer">
              <input
                type="radio"
                name="topic"
                value={key}
                checked={topic === key}
                onChange={() => setTopic(key)}
                className="peer sr-only"
              />
              <span className="block rounded-full border border-ink/15 px-5 py-2.5 text-[0.78rem] font-semibold tracking-[0.1em] text-ink-2 uppercase transition-colors duration-300 peer-checked:border-terracotta peer-checked:bg-terracotta peer-checked:text-cream peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-terracotta">
                <EditableText
                  path={[...formPath, "subjectOptions", key]}
                  value={f.subjectOptions[key]}
                  label="Option d'objet"
                />
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <EditableText
          path={[...formPath, "message"]}
          value={f.message}
          as="span"
          className="eyebrow mb-2.5 block"
          label="Champ — Message"
        />
        <textarea
          name="message"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${field} resize-y`}
        />
      </label>

      {error && (
        <EditableText
          path={[...formPath, "required"]}
          value={f.required}
          as="p"
          className="text-[0.875rem] text-terracotta"
          label="Message d'erreur"
        />
      )}

      <button
        type="submit"
        className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[0.8125rem] font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-500 hover:bg-terracotta"
      >
        <EditableText
          path={[...formPath, "send"]}
          value={f.send}
          label="Bouton Envoyer"
        />
        <svg viewBox="0 0 16 16" className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">
          <path
            d="M2 8h11M9 3.5 13.5 8 9 12.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}
