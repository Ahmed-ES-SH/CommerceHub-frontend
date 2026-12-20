/*
  The empty frame of a dashboard while the server checks who is asking: the
  top bar and the side navigation keep their places and say nothing yet.
*/
export default function DashboardFrameLoading() {
  return (
    <div aria-hidden="true" className="flex min-h-full flex-1 flex-col bg-pavement">
      <div className="h-16 border-b border-kerb-line bg-canvas-white" />
      <div className="flex flex-1 flex-col lg:flex-row">
        <div className="hidden w-60 shrink-0 bg-night-ink lg:block" />
        <div className="flex-1" />
      </div>
    </div>
  );
}
