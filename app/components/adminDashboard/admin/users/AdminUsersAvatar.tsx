import { User } from "lucide-react";

/* A neutral person icon for every row; user photos are not part of the sample data. */
export default function AdminUsersAvatar() {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 flex-none place-items-center rounded-full bg-pavement-deep text-dusk-ink"
    >
      <User className="size-5" aria-hidden="true" focusable="false" />
    </span>
  );
}
