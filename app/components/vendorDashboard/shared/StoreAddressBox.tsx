import type { ComponentProps, ReactNode, Ref } from "react";

type StoreAddressBoxProps = Omit<ComponentProps<"input">, "ref" | "className"> & {
  inputRef?: Ref<HTMLInputElement>;
  /** The fixed part shown before the input; a store uses "/s/". */
  prefix?: string;
  /** Shown after the text, such as the lock of an address that can't change. */
  trailing?: ReactNode;
};

/*
  The web address of a store as one box: the fixed "/s/" and the part the
  seller owns. The address always reads left to right, in either language.
*/
export default function StoreAddressBox({
  inputRef,
  prefix = "/s/",
  trailing,
  ...input
}: StoreAddressBoxProps) {
  return (
    <div
      dir="ltr"
      className="flex h-12 min-w-0 items-center overflow-hidden rounded-[10px] border-[1.5px] border-dusk-ink bg-canvas-white focus-within:border-awning-cobalt focus-within:ring-2 focus-within:ring-awning-cobalt/20 has-[[aria-invalid=true]]:border-2 has-[[aria-invalid=true]]:border-error-brick sm:flex-1"
    >
      <span
        aria-hidden="true"
        className="flex h-full max-w-1/2 flex-none select-none items-center border-e border-kerb-line bg-pavement px-3.5 text-[0.95rem] text-dusk-ink"
      >
        <span className="truncate">{prefix}</span>
      </span>
      <input
        {...input}
        ref={inputRef}
        type="text"
        dir="ltr"
        autoComplete="off"
        spellCheck={false}
        className="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-base text-night-ink focus:outline-none"
      />
      {trailing}
    </div>
  );
}
