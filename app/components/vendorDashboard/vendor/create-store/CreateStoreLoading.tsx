/*
  While the page learns who is signed in, the form waits. The shape of the
  panels is already there, so the page does not jump when the form appears.
*/
export default function CreateStoreLoading() {
  return (
    <div className="grid gap-6 lg:grid-cols-2" aria-busy="true">
      <div className="flex flex-col gap-6">
        <div className="h-[280px] rounded-2xl border border-kerb-line bg-canvas-white" />
        <div className="h-[320px] rounded-2xl border border-kerb-line bg-canvas-white" />
      </div>
      <div className="h-[640px] rounded-2xl bg-night-ink" />
    </div>
  );
}
