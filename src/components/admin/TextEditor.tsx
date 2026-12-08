"use client";

import { useState, type ReactNode } from "react";

import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { saveDictionary } from "@/app/(admin)/admin/actions";
import { blankLike, humanize, isLongField, setIn } from "@/lib/admin-utils";
import {
  AddButton,
  Card,
  EmptyState,
  RowActions,
  SaveBar,
  TextField,
} from "./fields";
import { useSave } from "./useSave";

type Draft = Record<string, unknown>;

function move<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length) return items;
  const copy = items.slice();
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

export default function TextEditor({
  locale,
  initial,
}: {
  locale: Locale;
  initial: Dictionary;
}) {
  const [baseline, setBaseline] = useState<Draft>(() => initial as unknown as Draft);
  const [draft, setDraft] = useState<Draft>(() => initial as unknown as Draft);
  const { pending, status, run } = useSave();

  const update = (path: (string | number)[], value: unknown) =>
    setDraft((current) => setIn(current, path, value));

  const renderString = (path: (string | number)[], key: string, value: string) => {
    if (isLongField(key, value)) {
      return (
        <label key={path.join(".")} className="block">
          <span className="mb-1.5 block text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
            {humanize(key)}
          </span>
          <textarea
            value={value}
            rows={Math.min(8, Math.max(3, Math.ceil(value.length / 70)))}
            onChange={(event) => update(path, event.target.value)}
            className="w-full resize-y rounded-[0.2rem] border border-ink/15 bg-paper px-3.5 py-2.5 text-[0.925rem] text-ink transition-colors focus:border-terracotta focus:outline-none"
          />
        </label>
      );
    }

    return (
      <TextField
        key={path.join(".")}
        label={humanize(key)}
        value={value}
        onChange={(event) => update(path, event.target.value)}
      />
    );
  };

  const renderStringArray = (
    path: (string | number)[],
    items: string[],
    label: string,
  ) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
          {label}
        </p>
        <AddButton onClick={() => update(path, [...items, ""])}>Ajouter</AddButton>
      </div>
      {items.length === 0 ? (
        <EmptyState>Aucun élément pour le moment.</EmptyState>
      ) : (
        items.map((item, index) => (
          <div key={index} className="flex items-start gap-2">
            <textarea
              value={item}
              rows={Math.min(6, Math.max(2, Math.ceil(item.length / 70)))}
              onChange={(event) => {
                const copy = items.slice();
                copy[index] = event.target.value;
                update(path, copy);
              }}
              className="w-full resize-y rounded-[0.2rem] border border-ink/15 bg-paper px-3 py-2 text-[0.9rem] text-ink focus:border-terracotta focus:outline-none"
            />
            <div className="pt-1">
              <RowActions
                onUp={() => update(path, move(items, index, index - 1))}
                onDown={() => update(path, move(items, index, index + 1))}
                onRemove={() => update(path, items.filter((_, i) => i !== index))}
                disableUp={index === 0}
                disableDown={index === items.length - 1}
              />
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderObjectArray = (
    path: (string | number)[],
    items: Draft[],
    label: string,
  ) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
          {label}
        </p>
        <AddButton
          onClick={() =>
            update(path, [...items, blankLike(items[0] ?? { label: "", value: "" })])
          }
        >
          Ajouter
        </AddButton>
      </div>
      {items.length === 0 ? (
        <EmptyState>Aucun élément pour le moment.</EmptyState>
      ) : (
        items.map((item, index) => (
          <div
            key={index}
            className="rounded-[0.3rem] border border-ink/10 bg-cream-2 p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-[0.72rem] font-semibold tracking-[0.1em] text-ink-3 uppercase">
                Élément {index + 1}
              </p>
              <RowActions
                onUp={() => update(path, move(items, index, index - 1))}
                onDown={() => update(path, move(items, index, index + 1))}
                onRemove={() => update(path, items.filter((_, i) => i !== index))}
                disableUp={index === 0}
                disableDown={index === items.length - 1}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(item).map(([key, value]) => (
                <div key={key} className="sm:col-span-2">
                  {renderValue([...path, index, key], key, value)}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderValue = (
    path: (string | number)[],
    key: string,
    value: unknown,
  ): ReactNode => {
    if (typeof value === "string") return renderString(path, key, value);
    if (typeof value === "number") {
      return (
        <TextField
          key={path.join(".")}
          label={humanize(key)}
          type="number"
          value={value}
          onChange={(event) => update(path, Number(event.target.value))}
        />
      );
    }
    if (typeof value === "boolean") {
      return (
        <label key={path.join(".")} className="flex items-center gap-2 text-[0.9rem]">
          <input
            type="checkbox"
            checked={value}
            onChange={(event) => update(path, event.target.checked)}
          />
          {humanize(key)}
        </label>
      );
    }
    if (Array.isArray(value)) {
      if (value.length === 0 || typeof value[0] === "string") {
        return renderStringArray(path, value as string[], humanize(key));
      }
      return renderObjectArray(path, value as Draft[], humanize(key));
    }
    if (value && typeof value === "object") {
      const entries = Object.entries(value as Draft);
      // A group of short fields is rendered inline; long copy gets its own block.
      return (
        <div key={path.join(".")} className="space-y-3">
          <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
            {humanize(key)}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {entries.map(([childKey, child]) => (
              <div
                key={childKey}
                className={
                  typeof child === "string" && isLongField(childKey, child)
                    ? "sm:col-span-2"
                    : typeof child === "object"
                      ? "sm:col-span-2"
                      : ""
                }
              >
                {renderValue([...path, childKey], childKey, child)}
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  const save = () =>
    run(
      () => saveDictionary(locale, draft),
      () => setBaseline(draft),
    );

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl leading-tight tracking-[-0.02em]">
          Textes du site
        </h1>
        <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
          Tous les mots affichés sur le site. Vous modifiez actuellement la
          version{" "}
          <strong>{locale === "fr" ? "française" : "anglaise"}</strong>.
        </p>
      </div>

      <div className="space-y-5">
        {Object.entries(draft).map(([key, value]) => {
          if (Array.isArray(value)) {
            return (
              <Card key={key} title={humanize(key)}>
                {renderValue([key], key, value)}
              </Card>
            );
          }
          if (value && typeof value === "object") {
            return (
              <Card key={key} title={humanize(key)}>
                <div className="grid gap-4 sm:grid-cols-2">
                  {Object.entries(value as Draft).map(([childKey, child]) => (
                    <div
                      key={childKey}
                      className={
                        typeof child === "string" && isLongField(childKey, child)
                          ? "sm:col-span-2"
                          : typeof child === "object"
                            ? "sm:col-span-2"
                            : ""
                      }
                    >
                      {renderValue([key, childKey], childKey, child)}
                    </div>
                  ))}
                </div>
              </Card>
            );
          }
          return (
            <Card key={key}>{renderValue([key], key, value)}</Card>
          );
        })}
      </div>

      <SaveBar
        pending={pending}
        status={status}
        onSave={save}
        onReset={() => setDraft(baseline)}
      />
    </div>
  );
}
