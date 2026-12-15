/* One category the store sells in: the whole row ticks its box. */
export default function LandingPageCategoryOption({
  name,
  checked,
  disabled,
  onToggle,
}: {
  name: string;
  checked: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  return (
    <li>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-kerb-line px-3 py-2 has-[:checked]:border-awning-cobalt has-[:checked]:bg-awning-mist has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={onToggle}
          className="size-[18px] shrink-0 cursor-pointer accent-awning-cobalt disabled:cursor-not-allowed"
        />
        <bdi className="min-w-0 text-[0.95rem] font-semibold wrap-anywhere">{name}</bdi>
      </label>
    </li>
  );
}
