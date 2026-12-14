import type {
  UploadProductPhotoInput,
  UploadProductPhotoResult,
} from "@/app/helpers/dashboard/uploadProductPhoto";

/*
  The photos picked in one product form: their files, their previews and their
  uploads, by photo key. They live outside the form's values, so progress never
  counts as a change.

  The previews are object URLs, which the browser keeps until they are revoked.
  Next.js hides a page it leaves and may show it again as it was, and React
  can't tell us which of the two a cleanup is for. So when the form stops
  listening, the uploads stop and the previews are revoked; when it listens
  again, both start again from the files.
*/

export type PhotoUpload = {
  url: string;
  state: "uploading" | "failed" | "done";
  percent: number;
};
export type PhotoUploadsSnapshot = Readonly<Record<string, PhotoUpload>>;

type Entry = Omit<PhotoUpload, "url"> & {
  file: File;
  /** null while the form is hidden. */
  url: string | null;
  retry: boolean;
  controller: AbortController | null;
};

type UploadFile = (
  input: Pick<UploadProductPhotoInput, "file" | "retry" | "onProgress" | "signal">,
) => Promise<UploadProductPhotoResult>;

export function createPhotoUploads({
  upload,
  onUploaded,
}: {
  upload: UploadFile;
  onUploaded: (key: string, id: string) => void;
}) {
  const entries = new Map<string, Entry>();
  const listeners = new Set<() => void>();
  let snapshot: PhotoUploadsSnapshot = {};

  function publish() {
    snapshot = Object.fromEntries(
      [...entries].map(([key, { url, state, percent }]) => [key, { url: url ?? "", state, percent }]),
    );
    listeners.forEach((listener) => listener());
  }

  async function start(key: string, entry: Entry) {
    const controller = new AbortController();
    entry.controller = controller;
    entry.state = "uploading";
    entry.percent = 0;
    const result = await upload({
      file: entry.file,
      retry: entry.retry,
      signal: controller.signal,
      onProgress: (percent) => {
        if (controller.signal.aborted) return;
        entry.percent = percent;
        publish();
      },
    });
    if (controller.signal.aborted) return;
    entry.state = result.ok ? "done" : "failed";
    // The id goes first: once no photo is uploading, the form can be saved.
    if (result.ok) onUploaded(key, result.data.id);
    publish();
  }

  function release(entry: Entry) {
    entry.controller?.abort();
    if (entry.url) URL.revokeObjectURL(entry.url);
    entry.url = null;
  }

  function resume() {
    if (entries.size === 0) return;
    for (const [key, entry] of entries) {
      entry.url = URL.createObjectURL(entry.file);
      if (entry.state === "uploading") void start(key, entry);
    }
    publish();
  }

  function drop(keys: string[]) {
    for (const key of keys) {
      const entry = entries.get(key);
      if (entry) release(entry);
      entries.delete(key);
    }
    publish();
  }

  return {
    read: () => snapshot,

    subscribe(listener: () => void) {
      const first = listeners.size === 0;
      listeners.add(listener);
      if (first) resume();
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) entries.forEach(release);
      };
    },

    /** Starts the upload and gives back the photo's preview. */
    add(key: string, file: File): string {
      const url = URL.createObjectURL(file);
      const entry: Entry = {
        file,
        url,
        state: "uploading",
        percent: 0,
        retry: false,
        controller: null,
      };
      entries.set(key, entry);
      void start(key, entry);
      publish();
      return url;
    },

    retry(key: string) {
      const entry = entries.get(key);
      if (entry?.state !== "failed") return;
      entry.retry = true;
      void start(key, entry);
      publish();
    },

    remove: (key: string) => drop([key]),

    /** Lets go of every photo that isn't in the list any more. */
    keepOnly: (keys: string[]) => drop([...entries.keys()].filter((key) => !keys.includes(key))),
  };
}
