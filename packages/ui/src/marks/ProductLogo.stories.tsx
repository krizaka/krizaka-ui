import type { Meta, StoryObj } from "@storybook/react-vite";

import { type MarkId, ProductLogo } from "./ProductLogo";

/** The six marks of the family (krizaka-internal#7459). */
const IDS = ["krizaka", "kridoc", "agents", "sovkora", "verikora", "folioviv"] as const satisfies readonly MarkId[];

/** A brand mark picked by id — for navigation, cards and lists driven by data. */
const meta = {
  title: "Brand/ProductLogo",
  component: ProductLogo,
  args: { id: "krizaka", size: 96, animated: true },
  argTypes: { id: { control: "inline-radio", options: IDS }, theme: { control: "inline-radio", options: ["light", "dark"] } },
} satisfies Meta<typeof ProductLogo>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Krizaka: Story = {};
export const Kridoc: Story = { args: { id: "kridoc" } };
export const Agents: Story = { args: { id: "agents" } };
export const Sovkora: Story = { args: { id: "sovkora" } };
export const Verikora: Story = { args: { id: "verikora" } };
export const Folioviv: Story = { args: { id: "folioviv" } };

/** Every mark, still (`animated={false}`), in the page's theme. */
export const AllStill: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      {IDS.map((id) => (
        <ProductLogo key={id} {...args} id={id} />
      ))}
    </div>
  ),
  args: { animated: false },
};

/** Every mark at 16 and 24 px: the small drawings (tabs, navigation). */
export const Small: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {[16, 24].map((size) => (
        <div key={size} className="flex items-center gap-6">
          {IDS.map((id) => (
            <ProductLogo key={id} {...args} id={id} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
  args: { animated: false },
};
