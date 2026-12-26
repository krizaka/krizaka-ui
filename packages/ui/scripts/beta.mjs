// The rules of the beta path (ADR-011 of krizaka-ui): a trial ships at `@krizaka/ui/beta/<name>` (source: `src/beta/<name>/`),
// and nobody mistakes it for a stable component or forgets it. Pure functions; `registry.test.mjs` runs them on the package.

/** How far ahead a review date may be: a trial is judged within a quarter. */
const REVIEW_DAYS = 90;
const DAY_MS = 86_400_000;
const THREE_WAYS_OUT = "promote it (its own stable entry), rework it (a new date, with the reason written on its issue) or remove it";
const FIELDS = {
  screen: "the product and the screen that will use it",
  issue: "its issue, `<repo>#<n>`",
  owner: "who answers for it",
  reviewBy: `the date it is judged, \`YYYY-MM-DD\`, at most ${REVIEW_DAYS} days away`,
};

const isDay = (value) => {
  const time = Date.parse(`${value}T00:00:00Z`);
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(value);
};

/** What each field must look like once it is there. */
const READS = { screen: () => true, issue: (value) => /^[\w.-]+#\d+$/.test(value), owner: () => true, reviewBy: isDay };

/** What is wrong with a beta's `trial` block on the day `today` (`YYYY-MM-DD`), one sentence each. */
export function trialProblems(name, trial, today) {
  const missing = Object.entries(FIELDS).filter(([field]) => !(trial?.[field]?.trim() && READS[field](trial[field])));
  if (missing.length > 0) {
    return missing.map(([field, what]) => `${name}: \`trial.${field}\` in its meta.ts says ${what}`);
  }
  const days = (Date.parse(trial.reviewBy) - Date.parse(today)) / DAY_MS;
  if (days < 0) {
    return [`${name}: its review date (${trial.reviewBy}) has passed: ${THREE_WAYS_OUT} (${trial.issue})`];
  }
  if (days > REVIEW_DAYS) {
    return [`${name}: its review date (${trial.reviewBy}) is more than ${REVIEW_DAYS} days away: on that day, ${THREE_WAYS_OUT}; choose a nearer one`];
  }
  return [];
}

const isBeta = (path) => path.startsWith("beta/");
const SPECIFIER = /(?:from|import)\s*\(?\s*"([^"]+)"/g;
/** `../beta/x` or `@krizaka/ui/beta/x`. */
const namesBeta = (specifier) => specifier.startsWith("@krizaka/ui/beta/") || (specifier.startsWith(".") && specifier.includes("/beta/"));

/** The shipped files outside `src/beta` that import a beta: a stable entry never stands on a trial. */
export function betaImportProblems(files) {
  return files
    .filter(({ path }) => !isBeta(path))
    .flatMap(({ path, source }) => [...source.matchAll(SPECIFIER)].map(([, specifier]) => ({ path, specifier })))
    .filter(({ specifier }) => namesBeta(specifier))
    .map(({ path, specifier }) => `src/${path} imports \`${specifier}\`: a stable entry never imports a beta`);
}

/** The betas without a row of their own in `size-limit`. */
export function sizeRowProblems(names, sizeLimit) {
  const measured = new Set(sizeLimit.map((row) => row.name.split(" ")[0]));
  return names.filter((name) => !measured.has(`./${name}`)).map((name) => `${name}: no \`size-limit\` row in package.json (name it \`./${name}\`)`);
}
