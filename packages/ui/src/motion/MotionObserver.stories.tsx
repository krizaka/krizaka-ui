import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";

import { ProductLogo } from "../marks/ProductLogo";
import { Page, Section } from "../page/page";
import { PageHero } from "../page-hero/page-hero";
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

/** A public page: the title of the hero is written, the rows rise one by one, each section arrives as it is reached. */
export const RevealSections: Story = {
  render: () => (
    <>
      <MotionObserver />
      <PageHero
        data-arrive
        backdrop="none"
        title={
          <>
            <span className="block">One sentence.</span> <span className="block">Then the other.</span>
          </>
        }
        lead="What stands beside the title rises after it. Scroll."
      />
      <Page>
        <ul className="m-0 list-none p-0 pb-64">
          {(["sovkora", "verikora", "folioviv"] as const).map((id, index) => (
            <li key={id} data-reveal="rise" style={{ "--kz-delay": `${index * 90}ms` } as CSSProperties} className="flex items-center gap-3 border-t border-border-default py-5 text-fg">
              <span data-reveal-mark="" className="inline-flex">
                <ProductLogo id={id} size={32} animated={false} />
              </span>
              {id}
            </li>
          ))}
        </ul>
      </Page>
      {["What it does", "What it costs", "Where to start"].map((title) => (
        <Section key={title} title={title} id={title.toLowerCase().replaceAll(" ", "-")} reveal="section">
          <p className="text-fg-secondary">The title is written, its content rises into place.</p>
        </Section>
      ))}
    </>
  ),
};
