import type { Path } from "./admin-utils";

/** One change made in the inline editor, ready to be persisted. */
export type InlinePatch = {
  path: Path;
  value: string | number;
};

/** Stable key used by the client draft to de-duplicate pending edits. */
export function patchKey(path: Path): string {
  return JSON.stringify(path);
}
