import { Zigzag } from "@krizaka/ui/beta/word-marks";

// The words that carry the title, underlined as with a pen.
export default function WordMarksTitle() {
  return (
    <h1 className="font-display text-5xl text-title">
      Agents that ship. A person who <Zigzag>decides.</Zigzag>
    </h1>
  );
}
