import { StruckClaims } from "@krizaka/ui/beta/word-marks";

const claims = [
  { claim: "Twice as fast.", reason: "We measured nothing. So we say nothing." },
  { claim: "Zero errors.", reason: "A check only sees what it was written for." },
];

// The sentences the page refuses to say, and why.
export default function WordMarksClaims() {
  return <StruckClaims claims={claims} struckLabel="We do not say:" />;
}
