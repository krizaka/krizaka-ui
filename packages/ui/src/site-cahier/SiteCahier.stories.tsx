import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import JavaReleasesExample from "../../registry/examples/site-cahier/java-releases";
import MotionLabExample from "../../registry/examples/site-cahier/motion-lab";
import TsChangelogExample from "../../registry/examples/site-cahier/ts-changelog";
import TsDocExample from "../../registry/examples/site-cahier/ts-doc";
import UiHomeExample from "../../registry/examples/site-cahier/ui-home";
import { SiteCahier, SiteCahierDoc } from "./site-cahier";

/** SiteCahier — a retro block of the Krizaka style. Each story renders a named example. */
const meta = {
  title: "Templates/SiteCahier",
  component: SiteCahier,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SiteCahier>;
export default meta;

type Story = StoryObj;

export const UiHome: Story = { render: () => <UiHomeExample /> };
/** On a phone (390 × 844). */
export const UiHomePhone: Story = { render: () => <UiHomeExample />, parameters: { phone: true } };
export const JavaReleases: Story = { render: () => <JavaReleasesExample /> };
/** On a phone (390 × 844). */
export const JavaReleasesPhone: Story = { render: () => <JavaReleasesExample />, parameters: { phone: true } };
export const MotionLab: Story = { render: () => <MotionLabExample /> };
/** On a phone (390 × 844). */
export const MotionLabPhone: Story = { render: () => <MotionLabExample />, parameters: { phone: true } };
export const TsDoc: Story = { render: () => <TsDocExample /> };
/** On a phone (390 × 844). */
export const TsDocPhone: Story = { render: () => <TsDocExample />, parameters: { phone: true } };
export const TsChangelog: Story = { render: () => <TsChangelogExample /> };
/** On a phone (390 × 844). */
export const TsChangelogPhone: Story = { render: () => <TsChangelogExample />, parameters: { phone: true } };

/** A margin a product sets on a paragraph or a list through a class is kept (the prose spacing sits under the utilities). */
export const DocClassMargin: Story = {
  render: () => (
    <SiteCahierDoc title="Notes">
      <p className="mb-8">Spaced.</p>
      <ol className="mb-0"><li>One</li></ol>
    </SiteCahierDoc>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(getComputedStyle(canvas.getByText("Spaced.")).marginBottom).toBe("32px");
    await expect(getComputedStyle(canvas.getByRole("list")).marginBottom).toBe("0px");
  },
};
