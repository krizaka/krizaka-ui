import type { Meta, StoryObj } from "@storybook/react-vite";

import { SovkoraLogo } from "./SovkoraLogo";

/** The Sovkora mark. Decorative by default; `title` makes it an image with an accessible name. */
const meta = {
  title: "Brand/SovkoraLogo",
  component: SovkoraLogo,
  args: { size: 96, animated: true },
} satisfies Meta<typeof SovkoraLogo>;
export default meta;

type Story = StoryObj<typeof meta>;

/** The breath on (still under prefers-reduced-motion). */
export const Animated: Story = {};

/** Still: `animated={false}`. */
export const Still: Story = { args: { animated: false } };

/** Named: an image for assistive technology. */
export const WithTitle: Story = { args: { title: "Sovkora" } };

/** The small size used in navigation: below 32 px, the mark's small drawing. */
export const Small: Story = { args: { size: 24 } };
