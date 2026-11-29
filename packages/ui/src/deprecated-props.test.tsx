import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ArgumentCard } from "./argument-card";
import { CardGrid } from "./card-grid";
import { withoutIgnoredProps } from "./deprecated";

describe("withoutIgnoredProps", () => {
  it("drops the named keys and keeps the others", () => {
    expect(withoutIgnoredProps({ hover: "light", id: "a" }, ["hover", "light"])).toEqual({ id: "a" });
  });

  it("keeps an ignored deprecated prop off the DOM", () => {
    const { container } = render(
      <>
        <CardGrid hover="light" light>
          <i />
        </CardGrid>
        <ArgumentCard id="t" title="T" hook={{ label: "Trap", text: "x" }} hover="quiet" />
      </>,
    );
    expect(container.querySelector("[hover]")).toBeNull();
    expect(container.querySelector("[light]")).toBeNull();
  });
});
