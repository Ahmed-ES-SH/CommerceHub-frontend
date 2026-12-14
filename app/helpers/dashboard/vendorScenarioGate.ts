/*
  The two states of the ?mock= switch that every vendor data helper shares:
  "failed" is a call that does not answer and "loading" keeps the page on its
  skeleton long enough to review it (research R6).

  SWAP POINT: goes when the helpers call the API and report its failures.
*/
const LOADING_REVIEW_MS = 1500;

/** True when the sample call must fail; a loading sample waits first. */
export async function scenarioFails(scenario: string): Promise<boolean> {
  if (scenario === "failed") return true;
  if (scenario === "loading") {
    await new Promise((resolve) => setTimeout(resolve, LOADING_REVIEW_MS));
  }
  return false;
}
