"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import type { Artist } from "@/lib/content";

type Topic = "booking" | "press" | "other";

/**
 * There is no backend behind this site, so the form composes a mailto:
 * instead of pretending to submit. The copy says so explicitly.
 */
export default function ContactForm({
  dict,
  artist,
}: {
  dict: Dictionary;
  artist: Artist;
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

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-2.5 block">{f.name}</span>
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
          <span className="eyebrow mb-2.5 block">{f.email}</span>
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
        <legend className="eyebrow mb-2.5">{f.subject}</legend>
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
                {f.subjectOptions[key]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="eyebrow mb-2.5 block">{f.message}</span>
        <textarea
          name="message"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${field} resize-y`}
        />
      </label>

      {error && (
        <p role="alert" className="text-[0.875rem] text-terracotta">
          {f.required}
        </p>
      )}

      <button
        type="submit"
        className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[0.8125rem] font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-500 hover:bg-terracotta"
      >
        {f.send}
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
