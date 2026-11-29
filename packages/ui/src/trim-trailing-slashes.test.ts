import { describe, expect, it } from "vitest";

import { trimTrailingSlashes } from "./trim-trailing-slashes";

describe("trimTrailingSlashes", () => {
  it("drops every slash at the end", () => {
    expect(trimTrailingSlashes("/docs///")).toBe("/docs");
    expect(trimTrailingSlashes("https://a.test/maps/v1/")).toBe("https://a.test/maps/v1");
  });
  it("keeps inner slashes and empties a run of slashes", () => {
    expect(trimTrailingSlashes("/a/b")).toBe("/a/b");
    expect(trimTrailingSlashes("///")).toBe("");
    expect(trimTrailingSlashes("")).toBe("");
  });
  it("is linear on a long run", () => {
    expect(trimTrailingSlashes(`x${"/".repeat(200_000)}`)).toBe("x");
  });
});
