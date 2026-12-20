import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import BandsExample from "../../registry/examples/product-page/bands";
import FixtureExample from "../../registry/examples/product-page/fixture";
import FooterExample from "../../registry/examples/product-page/footer";
import HeroExample from "../../registry/examples/product-page/hero";
import SceneNoteExample from "../../registry/examples/product-page/scene-note";
import ScenesExample from "../../registry/examples/product-page/scenes";
import { ProductPage } from "./product-page";

/** Product page — a page template from data only, and its blocks. Each story renders a named example; the runner shoots them still (reduced motion). */
const meta = {
  title: "Templates/ProductPage",
  component: ProductPage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ProductPage>;
export default meta;

type Story = StoryObj;

export const Fixture: Story = { render: () => <FixtureExample /> };
/** On a phone (390 × 844): the hero's document shrinks to the finding, the story's steps pass under its stage. */
export const FixturePhone: Story = { render: () => <FixtureExample />, parameters: { phone: true } };
export const Hero: Story = { render: () => <HeroExample /> };
/** Nothing moves under the pointer: the hero's layers, the buttons and a scene keep their transform while the pointer crosses them. */
export const HeroStill: Story = {
  render: () => (
    <>
      <HeroExample />
      <ScenesExample />
    </>
  ),
  play: async ({ canvasElement }) => {
    const targets = [canvasElement.querySelector(".kz-pp-hero"), ...canvasElement.querySelectorAll("a"), canvasElement.querySelector(".kz-pp-scene")].filter((t): t is Element => t !== null);
    const transforms = (): string[] => [...canvasElement.querySelectorAll(".kz-pp-hero *, a, .kz-pp-scene, .kz-pp-scene *")].map((el) => getComputedStyle(el).transform);
    const before = transforms();
    for (const target of targets) {
      await userEvent.hover(target);
    }
    await expect(transforms()).toEqual(before);
  },
};
export const HeroPhone: Story = { render: () => <HeroExample />, parameters: { phone: true } };
export const Scenes: Story = { render: () => <ScenesExample /> };
/** On a phone (390 px) the first scene draws its phone version in the phone frame; only its files are requested. */
export const ScenesPhone: Story = {
  render: () => <ScenesExample />,
  parameters: { phone: true },
  play: async ({ canvasElement }) => {
    if (!globalThis.matchMedia("(max-width: 47.99rem)").matches) {
      return;
    }
    const canvas = within(canvasElement);
    await expect(canvas.getByAltText("The binder on a phone.")).toBeVisible();
    await expect(canvas.queryByAltText("The binder lists every document of the file.")).toBeNull();
    await expect(canvasElement.querySelector(".kz-pp-scene [data-device='phone']")).not.toBeNull();
    await expect(canvasElement.querySelector(".kz-pp-scene [data-frame-field]")).toBeNull();
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(globalThis.innerWidth);
  },
};
/** At 768 and 1440 px the first scene draws its desktop version: the phone one is not mounted, so its files are not requested. */
export const ScenesDesktop: Story = {
  render: () => <ScenesExample />,
  play: async ({ canvasElement }) => {
    if (globalThis.matchMedia("(max-width: 47.99rem)").matches) {
      return;
    }
    const canvas = within(canvasElement);
    await expect(canvas.getByAltText("The binder lists every document of the file.")).toBeVisible();
    await expect(canvas.queryByAltText("The binder on a phone.")).toBeNull();
  },
};
export const Bands: Story = { render: () => <BandsExample /> };
export const Footer: Story = { render: () => <FooterExample /> };
export const SceneNote: Story = { render: () => <SceneNoteExample /> };
