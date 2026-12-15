import type { Announcement } from "@/app/hooks/dashboard/useAnnouncement";

/* The polite line that reads out a move or a removal (useAnnouncement.tsx). */
export default function LandingPageAnnouncement({
  announcement,
}: {
  announcement: Announcement | null;
}) {
  return (
    <p role="status" aria-live="polite" className="sr-only">
      {announcement && <span key={announcement.key}>{announcement.text}</span>}
    </p>
  );
}
