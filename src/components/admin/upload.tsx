"use client";

import { useRef, useState } from "react";

import { uploadMedia } from "@/app/(admin)/admin/actions";
import { Button } from "./fields";

export type UploadedImage = { url: string; width?: number; height?: number };

async function imageSize(
  file: File,
): Promise<{ width?: number; height?: number }> {
  if (typeof createImageBitmap !== "function") return {};
  try {
    const bitmap = await createImageBitmap(file);
    const size = { width: bitmap.width, height: bitmap.height };
    bitmap.close();
    return size;
  } catch {
    return {};
  }
}

export function ImageUpload({
  label = "Photo",
  value,
  folder = "images",
  onChange,
  hint,
}: {
  label?: string;
  value: string;
  folder?: string;
  onChange: (image: UploadedImage) => void;
  hint?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const size = await imageSize(file);
      const formData = new FormData();
      formData.set("kind", "image");
      formData.set("folder", folder);
      formData.set("file", file);
      if (size.width) formData.set("width", String(size.width));
      if (size.height) formData.set("height", String(size.height));

      const result = await uploadMedia(formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      onChange({ url: result.url, width: result.width, height: result.height });
    } catch {
      setError("Upload impossible. Réessayez.");
    } finally {
      setUploading(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <div>
      <p className="mb-1.5 text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
        {label}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-[0.25rem] border border-ink/10 bg-cream-2">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-[0.65rem] tracking-[0.1em] text-ink-3 uppercase">
              Vide
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => input.current?.click()}
              disabled={uploading}
            >
              {uploading ? "Envoi…" : value ? "Remplacer" : "Choisir une photo"}
            </Button>
            {value && (
              <Button
                type="button"
                variant="danger"
                onClick={() => onChange({ url: "" })}
              >
                Retirer
              </Button>
            )}
          </div>
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={(event) => pick(event.target.files?.[0])}
          />
          <input
            value={value}
            onChange={(event) => onChange({ url: event.target.value })}
            placeholder="https://… ou /images/…"
            className="w-full rounded-[0.2rem] border border-ink/15 bg-paper px-3 py-2 text-[0.8rem] text-ink-2 focus:border-terracotta focus:outline-none"
          />
          {hint && <p className="text-[0.72rem] text-ink-3">{hint}</p>}
          {error && <p className="text-[0.75rem] text-terracotta">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export function AudioUpload({
  value,
  folder = "audio",
  onChange,
}: {
  value: string;
  folder?: string;
  onChange: (url: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.set("kind", "audio");
      formData.set("folder", folder);
      formData.set("file", file);
      const result = await uploadMedia(formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      onChange(result.url);
    } catch {
      setError("Upload impossible. Réessayez.");
    } finally {
      setUploading(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <div>
      <p className="mb-1.5 text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
        Fichier audio (MP3 / WAV / OGG)
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => input.current?.click()}
          disabled={uploading}
        >
          {uploading ? "Envoi…" : value ? "Remplacer l'audio" : "Ajouter un audio"}
        </Button>
        {value && (
          <Button type="button" variant="danger" onClick={() => onChange("")}>
            Retirer
          </Button>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept="audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/x-m4a"
        className="hidden"
        onChange={(event) => pick(event.target.files?.[0])}
      />
      {value && (
        <audio controls preload="none" src={value} className="mt-3 w-full" />
      )}
      {error && <p className="mt-2 text-[0.75rem] text-terracotta">{error}</p>}
    </div>
  );
}
