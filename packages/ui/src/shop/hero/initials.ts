/** The small words of a French name: they join, they do not name. */
const JOINING = new Set(["de", "du", "des", "la", "le", "les", "et"]);
/** What an apostrophe, straight or curly, joins to the next word (« L'Atelier », « d’Élise », « qu'Oscar »). */
const ELIDED = /^(?:l|d|qu)['’]/iu;

/** The shop's initials: the first letters of its first two words that name it (« Pattes de Saint-Henri » → `PS`). */
export function initialsOf(name: string): string {
  // A word starts at its first letter or digit: « & », a dash or a quote alone is not a word.
  const words = name.split(/\s+/).map((word) => word.replace(/^[^\p{L}\p{N}]+/u, "").replace(ELIDED, "")).filter(Boolean);
  const naming = words.filter((word) => !JOINING.has(word.toLowerCase()));
  return (naming.length > 0 ? naming : words)
    .slice(0, 2)
    .map((word) => [...word][0]!.toUpperCase())
    .join("");
}
