import { Glyph, type GlyphProps } from "./base";

export const LockGlyph = (p: Readonly<GlyphProps>) => (
  <Glyph {...p}>
    <path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3" />
  </Glyph>
);
