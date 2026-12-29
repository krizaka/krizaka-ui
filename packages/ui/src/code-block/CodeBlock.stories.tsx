import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import AnnotatedExample from "../../registry/examples/code-block/annotated";
import BuildToolsExample from "../../registry/examples/code-block/build-tools";
import FileExample from "../../registry/examples/code-block/file";
import { CodeBlock } from "./code-block";

/** Code block — a page block. Each story renders a named example. */
const meta = {
  title: "Blocks/CodeBlock",
  component: CodeBlock,
} satisfies Meta<typeof CodeBlock>;
export default meta;

type Story = StoryObj;

export const File: Story = { render: () => <FileExample /> };
export const BuildTools: Story = { render: () => <BuildToolsExample /> };
export const Annotated: Story = { render: () => <AnnotatedExample /> };

const LONG = `tauri-plugin-krizaka = { git = "https://github.com/krizaka/krizaka-rust", tag = "v0.4.0" }`;
const bottomRoom = (sample: Element) => getComputedStyle(sample.querySelector("code")!).paddingBottom;

/**
 * A sample wider than its frame, and one that fits: the shared scroll bar in a real browser (krizaka-internal#8511).
 * No picture: the runner's browser hides every scroll bar, so there would be nothing to compare.
 */
export const Scrolls: Story = {
  parameters: { screenshot: false },
  render: () => (
    <div className="grid w-96 max-w-full gap-4">
      <CodeBlock code={LONG} language="toml" file="Cargo.toml" />
      <CodeBlock code="[dependencies]" language="toml" file="Cargo.toml" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [wide, narrow] = canvasElement.querySelectorAll("pre");
    if (!wide || !narrow) {
      throw new Error("the story draws two samples");
    }
    const bar = getComputedStyle(wide);
    await expect(bar.scrollbarWidth).toBe("thin");
    await expect(bar.scrollbarColor).toMatch(/^rgb\(\d+, \d+, \d+\) rgba\(0, 0, 0, 0\)$/);
    await expect(wide.scrollWidth).toBeGreaterThan(wide.clientWidth);
    await waitFor(() => expect(bottomRoom(wide)).toBe("5px"));
    await expect(bottomRoom(narrow)).toBe("13px");
    // The end of the longest line keeps its room, and nothing scrolls up or down.
    const code = wide.querySelector("code")!;
    await expect(wide.scrollWidth - code.offsetWidth).toBe(36);
    await expect(wide.scrollHeight).toBe(wide.clientHeight);
    // A page that wraps its code (the documentation site) has no line cut at the edge.
    code.style.cssText = "white-space: pre-wrap; overflow-wrap: anywhere";
    await waitFor(() => expect(wide.scrollWidth).toBe(wide.clientWidth));
    code.style.cssText = "";
  },
};
