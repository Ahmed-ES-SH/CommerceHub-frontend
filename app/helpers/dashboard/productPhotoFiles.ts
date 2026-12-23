/*
  The photos picked in one product form and not yet saved: their files, their
  previews and how far their uploads are, by photo key. They live outside the
  form's values, so progress never counts as a change. It also remembers the
  one upload that got no answer: that photo may be saved all the same.

  The previews are object URLs, which the browser keeps until they are revoked.
  Next.js hides a page it leaves and may show it again as it was, and React
  can't tell us which of the two a cleanup is for. So when the form stops
  listening, the previews are revoked; when it listens again, they are made
  again from the files.
*/

export type PhotoUpload = {
  url: string;
  /** "done" also before the upload: the photo then looks like any other. */
  state: "done" | "uploading" | "failed";
  percent: number;
};

type Entry = Omit<PhotoUpload, "url"> & {
  file: File;
  /** null while the form is hidden. */
  url: string | null;
};

export function createPhotoFiles() {
  const entries = new Map<string, Entry>();
  const listeners = new Set<() => void>();
  let snapshot: Readonly<Record<string, PhotoUpload>> = {};
  let lost: string | null = null;

  function publish() {
    snapshot = Object.fromEntries(
      [...entries].map(([key, { url, state, percent }]) => [key, { url: url ?? "", state, percent }]),
    );
    listeners.forEach((listener) => listener());
  }

  function release(entry: Entry) {
    if (entry.url) URL.revokeObjectURL(entry.url);
    entry.url = null;
  }

  function change(key: string, state: PhotoUpload["state"], percent = 0) {
    const entry = entries.get(key);
    if (!entry) return;
    entry.state = state;
    entry.percent = percent;
    publish();
  }

  return {
    read: () => snapshot,

    subscribe(listener: () => void) {
      if (listeners.size === 0 && entries.size > 0) {
        entries.forEach((entry) => (entry.url ??= URL.createObjectURL(entry.file)));
        publish();
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) entries.forEach(release);
      };
    },

    /** Keeps the file and gives back its preview. */
    add(key: string, file: File): string {
      const url = URL.createObjectURL(file);
      entries.set(key, { file, url, state: "done", percent: 100 });
      publish();
      return url;
    },

    fileOf: (key: string): File | undefined => entries.get(key)?.file,
    uploading: (key: string, percent: number) => change(key, "uploading", percent),

    failed(key: string, answered: boolean) {
      if (!answered) lost = key;
      change(key, "failed");
    },

    uploaded(key: string) {
      if (lost === key) lost = null;
      change(key, "done", 100);
    },

    lostKey: () => lost,

    remove(key: string) {
      const entry = entries.get(key);
      if (entry) release(entry);
      entries.delete(key);
      publish();
    },

    keepOnly(keys: readonly string[]) {
      entries.forEach((entry, key) => {
        if (keys.includes(key)) return;
        release(entry);
        entries.delete(key);
      });
      publish();
    },
  };
}
