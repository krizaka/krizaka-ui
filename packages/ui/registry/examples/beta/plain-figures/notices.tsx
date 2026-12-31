import { FadingNotices, type Notice } from "@krizaka/ui/beta/plain-figures";

const notices: Notice[] = [
  { id: "test", text: "A test was run again" },
  { id: "team", text: "A team finished" },
  { id: "check", text: "A check stopped answering", kept: "Taken on" },
  { id: "column", text: "A ticket changed column" },
];

// A notification fades. An alert stays until someone takes it.
export default function PlainFiguresNotices() {
  return <FadingNotices className="max-w-md" notices={notices} />;
}
