import { AnswerBoard, type BoardQuestion } from "@krizaka/ui/beta/answer-board";

const questions: BoardQuestion[] = [
  { id: "teams", label: "Several teams?", question: "> and several teams at the same time?", answer: "Yes.", text: "Each on its ticket, in its own copy of the code. It was a supervised trial.", stamp: "seen" },
  { id: "night", label: "A whole night, alone?", question: "> you sleep, it works?", answer: "Not yet.", text: "The first night shipped. But most of the tickets needed a person.", stamp: "open" },
  { id: "time", label: "How much time saved?", question: "> how much time does it save?", answer: "We don’t know.", text: "We measured nothing. An invented figure would be easy to write.", stamp: "unknown" },
];

// Each answer carries its stamp: seen, not yet, not measured.
export default function AnswerBoardQuestions() {
  return <AnswerBoard label="The hard questions" questions={questions} stamps={{ seen: "Seen in-house", open: "Not yet", unknown: "Not measured" }} />;
}
