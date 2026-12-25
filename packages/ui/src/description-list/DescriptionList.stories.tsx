import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import JobDetailsExample from "../../registry/examples/description-list/job-details";
import KeyValueGridExample from "../../registry/examples/description-list/key-value-grid";
import ReceiptExample from "../../registry/examples/description-list/receipt";
import RowsExample from "../../registry/examples/description-list/rows";

/** DescriptionList. Each story renders a named example of the registry (`registry/examples/description-list/*`): the code ui.krizaka.com shows. */
const meta = { title: "Primitives/DescriptionList" } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const JobDetails: Story = { render: () => <JobDetailsExample /> };
export const Receipt: Story = { render: () => <ReceiptExample /> };
export const KeyValueGrid: Story = { render: () => <KeyValueGridExample /> };
// The names keep their own width (12.5rem, or `--kz-dl-term`) however wide the list is; the sentence stops at 58 characters.
export const Rows: Story = {
  render: () => <RowsExample />,
  play: async ({ canvasElement }) => {
    const list = canvasElement.querySelector("dl")!;
    const nameWidth = () => Math.floor(list.querySelector("dt")!.getBoundingClientRect().width);
    const { maxWidth } = list.style;
    for (const width of ["48rem", "72rem"]) {
      list.style.maxWidth = width;
      await expect(nameWidth()).toBe(200);
    }
    list.style.setProperty("--kz-dl-term", "15rem");
    await expect(nameWidth()).toBe(240);
    list.style.removeProperty("--kz-dl-term");
    list.style.maxWidth = maxWidth;
  },
};
export const Rows360: Story = { render: () => <RowsExample />, parameters: { viewportWidth: 360, noOverflow: true } };
