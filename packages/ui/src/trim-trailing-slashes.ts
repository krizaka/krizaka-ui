/** `s` without the `/` that end it: a loop, so no regex can backtrack on a long run of slashes. */
export function trimTrailingSlashes(s: string): string {
  let end = s.length;
  while (end > 0 && s.codePointAt(end - 1) === 47) end--;
  return s.slice(0, end);
}
