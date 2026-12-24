import type { Meta, StoryObj } from "@storybook/react-vite";

import { type MarkId, ProductLogo } from "./ProductLogo";

/**
 * The family side by side (krizaka-internal#3845, #7459) — Krizaka, Kridoc, Krizaka Agents, Sovkora, Verikora and
 * Folioviv: each animal is its letter, one colour set per mark. Rendered (and screenshot-tested) in dark and light.
 */
const meta = {
  title: "Brand/Brand family",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

const FAMILY = [
  ["Krizaka", "krizaka"],
  ["Kridoc", "kridoc"],
  ["Krizaka Agents", "agents"],
  ["Sovkora", "sovkora"],
  ["Verikora", "verikora"],
  ["Folioviv", "folioviv"],
] as const satisfies readonly (readonly [string, MarkId])[];

/** The six marks at 128 px, then at 16 px with their small drawings (a tab, a menu). Still. */
export const Family: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-8">
        {FAMILY.map(([name, id]) => (
          <figure key={id} className="flex flex-col items-center gap-2">
            <ProductLogo id={id} size={128} animated={false} title={name} />
            <figcaption className="text-xs text-fg-secondary">{name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-8">
        {FAMILY.map(([name, id]) => (
          <span key={id} className="flex w-32 justify-center">
            <ProductLogo id={id} size={16} animated={false} title={name} />
          </span>
        ))}
      </div>
    </div>
  ),
};
