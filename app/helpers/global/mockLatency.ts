// Long enough to show the "Saving…" state, short enough not to annoy.
const MOCK_LATENCY_MS = 600;

/** The wait of a sample request: account settings and the seller's changes. */
export function mockLatency(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
}
