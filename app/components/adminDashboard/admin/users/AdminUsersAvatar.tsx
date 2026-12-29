/*
  The first letter of the first and of the last word. A masked name such as
  "O••• K•••" gives "OK". The non-joiner keeps two Arabic letters apart.
*/
function initialsOf(name: string): string {
  const letters = name.split(/\s+/).flatMap((word) => word.match(/[\p{L}\p{N}]/u)?.[0] ?? []);
  const ends = letters.length > 1 ? [letters[0], letters[letters.length - 1]] : letters;
  return ends.join("\u200c").toLocaleUpperCase();
}

/* The person's initials; the name always stands next to them. */
export default function AdminUsersAvatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 flex-none place-items-center rounded-full bg-pavement-deep text-[0.9rem] font-bold text-night-ink"
    >
      {initialsOf(name)}
    </span>
  );
}
