import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { View } from "react-native";

import { FoliovivMark } from "./FoliovivMark";
import { KrizakaMark } from "./KrizakaMark";
import { ProductMark } from "./ProductMark";
import { SovkoraMark } from "./SovkoraMark";
import { nativeFrame } from "./story-frame";
import { VerikoraMark } from "./VerikoraMark";

/** Native — the brand marks (react-native-svg), the geometry of the web marks. Still here; they breathe on a device when animated. */
const meta = {
  title: "Native/Marks",
  component: ProductMark,
  decorators: [nativeFrame],
  args: { id: "krizaka", size: 96, animated: false },
} satisfies Meta<typeof ProductMark>;
export default meta;

type Story = StoryObj<typeof meta>;

/** The brand family at 96 pt: Krizaka, Sovkora, Verikora, Folioviv, then Kridoc and Krizaka Agents by id. */
export const Family: Story = {
  render: (args) => (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
      <KrizakaMark {...args} title="Krizaka" />
      <SovkoraMark {...args} title="Sovkora" />
      <VerikoraMark {...args} title="Verikora" />
      <FoliovivMark {...args} title="Folioviv" />
      <ProductMark {...args} id="kridoc" title="Kridoc" />
      <ProductMark {...args} id="agents" title="Krizaka Agents" />
    </View>
  ),
};

/** Below 32 pt each mark draws its small drawing (tab bar, header). */
export const Small: Story = {
  render: (args) => (
    <View style={{ flexDirection: "row", gap: 16 }}>
      {(["krizaka", "kridoc", "agents", "sovkora", "verikora", "folioviv"] as const).map((id) => (
        <ProductMark key={id} {...args} id={id} size={24} />
      ))}
    </View>
  ),
};
