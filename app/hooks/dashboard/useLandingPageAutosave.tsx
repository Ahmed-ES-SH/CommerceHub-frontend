"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { saveLandingPageDraft } from "@/app/helpers/dashboard/saveLandingPageDraft";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";

/** Build notes 19: the draft saves itself one second after the last change. */
const SAVE_DELAY_MS = 1000;
const FIRST_RETRY_MS = 2000;
const LONGEST_RETRY_MS = 60_000;

function retryDelay(attempts: number): number {
  return Math.min(FIRST_RETRY_MS * 2 ** (attempts - 1), LONGEST_RETRY_MS);
}

/*
  Keeps the server's draft equal to the one on the page (build notes 19). The
  sections are a new array after every real change, so comparing arrays says
  what is unsaved. One save runs at a time; a change made during it is saved
  after it, so the newest draft always wins. A failed save is tried again
  with a growing delay, or one second after the next change.
*/
export function useLandingPageAutosave({
  sections,
  savedAt,
  sendable,
  paused,
  scenario,
}: {
  sections: DraftSection[];
  savedAt: string | null;
  /** False while a section has a problem: the API would refuse the whole draft. */
  sendable: boolean;
  /** While the page is being published, so the server's draft stays the one published. */
  paused: boolean;
  scenario: string;
}) {
  const [saved, setSaved] = useState({ sections, at: savedAt });
  const [failure, setFailure] = useState<{ sections: DraftSection[]; attempts: number } | null>(null);
  const [sending, setSending] = useState(false);
  /** The newest save, running or done; it gives the sections it saved, or null. */
  const lastSave = useRef<Promise<DraftSection[] | null> | null>(null);

  const unsaved = sections !== saved.sections;
  const due = unsaved && sendable && !sending && !paused;
  const delay = failure?.sections === sections ? retryDelay(failure.attempts) : SAVE_DELAY_MS;

  async function send(target: DraftSection[]): Promise<DraftSection[] | null> {
    setSending(true);
    const answer = await saveLandingPageDraft(target, scenario);
    setSending(false);
    if (!answer.ok) {
      setFailure((last) => ({ sections: target, attempts: (last?.attempts ?? 0) + 1 }));
      return null;
    }
    setSaved({ sections: target, at: answer.data.saved_at });
    setFailure(null);
    return target;
  }

  function save(target: DraftSection[]): Promise<DraftSection[] | null> {
    lastSave.current = send(target);
    return lastSave.current;
  }

  /** Waits for a running save, then saves these sections unless it already did. */
  async function saveNow(target: DraftSection[]): Promise<boolean> {
    const held = lastSave.current ? await lastSave.current : saved.sections;
    return held === target || (await save(target)) === target;
  }

  const saveDue = useEffectEvent(() => void save(sections));

  useEffect(() => {
    if (!due) return;
    const timer = setTimeout(() => saveDue(), delay);
    return () => clearTimeout(timer);
  }, [due, delay, sections]);

  // The browser's Back button leaves without a question, so the page saves on its way out.
  const saveOnLeave = useEffectEvent(() => {
    if (unsaved && sendable) void saveNow(sections);
  });

  useEffect(() => () => saveOnLeave(), []);

  return { unsaved, savedAt: saved.at, failed: unsaved && failure !== null, saveNow };
}
