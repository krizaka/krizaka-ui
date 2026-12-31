import type { Meta, StoryObj } from "@storybook/react-vite";

import QuestionsExample from "../../../registry/examples/beta/answer-board/questions";

/** AnswerBoard, a trial (`@krizaka/ui/beta/answer-board`). Each story renders a named example. */
const meta = { title: "Beta/AnswerBoard", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Questions: Story = { render: () => <QuestionsExample /> };
export const QuestionsPhone: Story = { ...Questions, parameters: phone };
