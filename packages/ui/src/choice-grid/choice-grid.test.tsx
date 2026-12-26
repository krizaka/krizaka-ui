import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ChoiceGrid } from "./index";

const items = [
  { id: "off", visual: null, name: "Off", disabled: true },
  { id: "a", visual: null, name: "A" },
  { id: "b", visual: null, name: "B", disabled: true },
  { id: "c", visual: null, name: "C" },
];
const focused = () => document.activeElement?.textContent;

describe("ChoiceGrid", () => {
  it("moves and chooses with the arrows of both axes, Home and End, round the ends and past the disabled choices", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    // @ephemeral: a unit test, no address holds the choice
    render(<ChoiceGrid label="Plan" items={items} defaultValue="a" onValueChange={onValueChange} />);
    screen.getByRole("radio", { name: "A" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(focused()).toBe("C");
    expect(onValueChange).toHaveBeenLastCalledWith("c");
    await user.keyboard("{ArrowDown}");
    expect(focused()).toBe("A");
    await user.keyboard("{ArrowLeft}");
    expect(focused()).toBe("C");
    await user.keyboard("{ArrowUp}");
    expect(focused()).toBe("A");
    await user.keyboard("{End}");
    expect(focused()).toBe("C");
    await user.keyboard("{Home}");
    expect(focused()).toBe("A");
    expect(onValueChange).toHaveBeenLastCalledWith("a");
    expect(onValueChange).toHaveBeenCalledTimes(6);
    expect(fireEvent.keyDown(document.activeElement!, { key: "ArrowRight" }), "the page does not scroll").toBe(false);
    expect(fireEvent.keyDown(document.activeElement!, { key: "a" }), "another key stays with the browser").toBe(true);
  });
});
