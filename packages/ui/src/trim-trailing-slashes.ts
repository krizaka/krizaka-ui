/** `s` without the `/` that end it: a loop, so no regex can backtrack on a long run of slashes. */
export function trimTrailingSlashes(s: string): string {
  let n = s.length;
  while (s[n - 1] === "/") n--;
  return s.slice(0, n);
}
