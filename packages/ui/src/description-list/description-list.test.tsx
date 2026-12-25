import { render, screen } from "@testing-library/react";

import { axeViolations } from "../test/axe";
import { DescriptionList, KeyValueGrid } from "./index";

const items = [
  { term: "Status", details: "Paid", hint: "Nov 15" },
  { term: "Credits", details: "12" },
];

describe("DescriptionList", () => {
  it("pairs each term with its value in a description list, with no axe violation", async () => {
    const { container } = render(<DescriptionList items={items} />);
    expect(container.querySelectorAll("dt")).toHaveLength(2);
    expect(screen.getByText("Status").nextElementSibling?.textContent).toBe("PaidNov 15");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("changes the layout, not the markup", () => {
    const { container } = render(<DescriptionList items={items} layout="inline" />);
    expect(container.querySelector("dl")?.className).toContain("divide-y");
    expect(container.querySelectorAll("dd")).toHaveLength(2);
  });

  it("draws a name and its sentence as a row", async () => {
    const pairs = [
      { term: "Who reads my documents?", details: "Nobody but the people you invite.", hint: "Checked on Dec 24" },
      { term: "Retention", details: "Thirty days, then the file is erased." },
    ];
    const { container } = render(<DescriptionList aria-label="Questions" items={pairs} layout="rows" />);
    const list = container.querySelector("dl")!;
    expect(list.className).toContain("divide-y");
    expect(list.className).toContain("border-y");
    for (const { term, details } of pairs) {
      const name = screen.getByText(term);
      expect(name.tagName).toBe("DT");
      expect(name.nextElementSibling?.tagName).toBe("DD");
      expect(name.nextElementSibling?.textContent).toContain(details);
      // The reading size on both, and the colour beside it: neither class drops the other.
      for (const cell of [name, name.nextElementSibling!]) {
        expect(cell.className.split(" ")).toEqual(expect.arrayContaining(["text-body-md", "text-fg"]));
      }
      expect(name.className).not.toContain("text-xs");
    }
    // A size container has no width of its own: in a column that fits its content (a hero's aside) the rows would collapse.
    expect(list.className).not.toContain("@container");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("keeps a stable key for terms that are not strings", () => {
    const { container } = render(<DescriptionList items={[{ id: "a", term: <b>A</b>, details: "1" }, { id: "b", term: <b>B</b>, details: "2" }]} />);
    expect(container.querySelectorAll("dt")).toHaveLength(2);
  });
});

describe("KeyValueGrid", () => {
  it("wraps its cards at the minimum width asked", () => {
    const { container } = render(<KeyValueGrid items={items} minWidth={14} />);
    expect(container.querySelector("dl")?.getAttribute("style")).toContain("--kz-kv-min: 14rem");
  });
});
