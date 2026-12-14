/**
  Whether the server now sends something else than it did when the page took
  its answer. A refresh hands over a new object with the same content, so
  identity alone cannot tell.
*/
export function serverDataMoved<Data>(before: Data, now: Data): boolean {
  return before !== now && JSON.stringify(before) !== JSON.stringify(now);
}
