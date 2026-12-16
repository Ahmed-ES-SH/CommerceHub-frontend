type CreateStoreFieldLabelProps = {
  label: string;
  /** "Required", "Recommended" or "Optional". */
  need: string;
  /** Left to the control, when it already says this itself with aria-required. */
  needHidden?: boolean;
};

/* A field's name with how much it is needed, in words. */
export default function CreateStoreFieldLabel({ label, need, needHidden = false }: CreateStoreFieldLabelProps) {
  return (
    <>
      {label}{" "}
      <span aria-hidden={needHidden || undefined} className="ms-1 text-[0.85rem] font-normal text-dusk-ink">
        {need}
      </span>
    </>
  );
}
