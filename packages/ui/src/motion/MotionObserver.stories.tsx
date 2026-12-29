import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";

import { Section } from "../page/page";
import { MotionObserver } from "./MotionObserver";

/**
 * Mounted once at the root of an app: `[data-reveal]` blocks below the screen appear once, in place, as they enter it
 * (`--kz-delay` staggers them). Nothing follows the pointer.
 */
const meta = {
  title: "Motion/MotionObserver",
  component: MotionObserver,
  render: () => (
    <>
      <MotionObserver />
      <div className="grid max-w-3xl gap-4 sm:grid-cols-3">
        {["Enter", "Reveal", "Open"].map((word, index) => (
          <section
            key={word}
            data-reveal
            style={{ "--kz-delay": `${index * 120}ms` } as CSSProperties}
            className="rounded-xl border border-border-default bg-surface-1 p-6"
          >
            <h2 className="font-display text-lg font-semibold text-fg">{word}</h2>
            <p className="mt-2 text-sm text-fg-secondary">One easing, one way to move.</p>
          </section>
        ))}
      </div>
      <a href="#signature" className="mt-6 inline-flex rounded-full bg-accent px-5 py-2 text-sm font-semibold text-on-accent">
        Get started
      </a>
    </>
  ),
} satisfies Meta<typeof MotionObserver>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Three cards revealed in sequence, a primary action with the sheen. */
export const RevealBlocks: Story = {};

/** Sections below the first screen: scroll, each one appears once, whole. */
export const RevealSections: Story = {
  render: () => (
    <>
      <MotionObserver />
      <p className="flex h-screen items-center text-fg">The first screen is there at once. Scroll.</p>
      {["What it does", "What it costs", "Where to start"].map((title) => (
        <Section key={title} title={title} id={title.toLowerCase().replaceAll(" ", "-")} reveal="section">
          <p className="text-fg-secondary">The heading and its content appear together, by opacity.</p>
        </Section>
      ))}
    </>
  ),
};
