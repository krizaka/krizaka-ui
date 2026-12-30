import { render, screen } from "@testing-library/react";

import { axeViolations } from "../test/axe";
import { Alert } from "./index";

describe("Alert", () => {
  it.each([
    ["danger", "alert"],
    ["warning", "alert"],
    ["info", "status"],
    ["success", "status"],
  ] as const)("a %s alert has role=%s", async (tone, role) => {
    const { container } = render(
      <Alert tone={tone} title="Heads up" icon={<svg />} action={<button type="button">Fix</button>}>
        Something to know.
      </Alert>,
    );
    const alert = screen.getByRole(role);
    expect(alert.dataset.tone).toBe(tone);
    expect(alert.querySelector("[aria-hidden]")).toBeTruthy();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("keeps the text a text role (contrast), the tone on the border and the icon", () => {
    render(<Alert tone="danger">Payment failed.</Alert>);
    const alert = screen.getByRole("alert");
    expect(alert.className).toContain("text-fg");
    expect(alert.className).toContain("border-danger/50");
  });

  it("puts the action under the text, aligned with it, when the alert is narrow", () => {
    render(
      <Alert title="Heads up" icon={<svg />} action={<button type="button">Review the whole schedule</button>}>
        Something to know.
      </Alert>,
    );
    const action = screen.getByRole("button").parentElement as HTMLElement;
    const text = screen.getByText("Something to know.").parentElement as HTMLElement;
    expect(screen.getByRole("status").className).toContain("@container");
    expect(action.className).toMatch(/(^| )col-start-2( |$)/);
    expect(action.className).toMatch(/(^| )row-start-2( |$)/);
    expect(text.className).toMatch(/(^| )col-start-2( |$)/);
  });

  it("renders the long-button example of the story with no fixed width and no axe finding", async () => {
    const { default: LongButton } = await import("../../registry/examples/alert/long-button");
    const { container } = render(<LongButton />);
    const alert = screen.getByRole("alert");
    expect(alert.className).toContain("@container");
    expect(alert.className).not.toMatch(/(^| )w-\[|(^| )min-w-/);
    expect(screen.getByRole("button").parentElement?.className).not.toMatch(/(^| )w-\[|(^| )shrink-0/);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("keeps the action beside the text when the alert is wide", () => {
    render(<Alert title="Heads up" action={<button type="button">Fix</button>} />);
    const action = screen.getByRole("button").parentElement as HTMLElement;
    expect(action.className).toContain("@md:col-start-3");
    expect(action.className).toContain("@md:row-start-1");
  });
});
