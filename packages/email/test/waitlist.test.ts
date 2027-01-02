import { describe, expect, it } from "vitest";

import { BRAND_IDS, BRAND_NAMES, renderEmail, templates } from "../src";

const confirmUrl = "https://www.example.com/api/waitlist/confirm?t=example";
const products = BRAND_IDS.filter((id) => id !== "krizaka");

describe.each(products)("waitlistConfirm of %s", (brand) => {
  const name = BRAND_NAMES[brand];

  it("names the product, the 48 hours and that no address joins the list without the click, in French and English", async () => {
    const fr = await renderEmail("waitlistConfirm", { brand, confirmUrl }, { locale: "fr" });
    const en = await renderEmail("waitlistConfirm", { brand, confirmUrl }, { locale: "en" });
    expect(fr.subject).toBe(`${name} : confirmez votre adresse`);
    expect(en.subject).toBe(`${name}: confirm your address`);
    expect(fr.text).toContain(`une invitation quand ${name} ouvrira`);
    expect(en.text).toContain(`an invitation when ${name} opens`);
    expect(fr.text).toContain("Le lien est valable 48 heures.");
    expect(en.text).toContain("The link is valid for 48 hours.");
    expect(fr.text).toContain("sans ce clic, votre adresse n’est pas ajoutée à la liste d’attente");
    expect(en.text).toContain("without this click, your address is not added to the waiting list");
    for (const email of [fr, en]) {
      expect(email.category).toBe("transactional");
      expect(email.text).toContain(confirmUrl);
    }
  });

  it("wears the product's brand and names no other product", async () => {
    const { html, text } = await renderEmail("waitlistConfirm", { brand, confirmUrl }, { locale: "fr" });
    expect(html).toContain(`brand/${brand}/mark-light-256.png`);
    for (const other of products.filter((id) => id !== brand)) expect(html + text).not.toContain(BRAND_NAMES[other]);
  });
});

it("says the life of the link the product chose, and refuses a link that is not https", async () => {
  const email = await renderEmail("waitlistConfirm", { brand: "verikora", confirmUrl, hours: 24 }, { locale: "en" });
  expect(email.text).toContain("The link is valid for 24 hours.");
  const parse = (p: object) => templates.waitlistConfirm.schema.safeParse({ confirmUrl, ...p }).success;
  expect(parse({})).toBe(true);
  expect(parse({ confirmUrl: "http://www.example.com/x" })).toBe(false);
  expect(parse({ hours: 0 })).toBe(false);
});
