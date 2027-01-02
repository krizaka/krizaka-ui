import { defineTemplate } from "../template";
import { BRAND_NAMES } from "../theme";
import { ConfirmLink, confirmLinkSchema } from "./confirm-link";

/** A product's waiting list: the person confirms the address the invitation (`signupInvitation`) will go to. */
export const waitlistConfirm = defineTemplate({
  category: "transactional",
  schema: confirmLinkSchema,
  subject: (p, t) => t("waitlistConfirm.subject", { brand: BRAND_NAMES[p.brand] }),
  preheader: (p, t) => t("waitlistConfirm.preheader", { hours: p.hours }),
  why: (p, t) => t("waitlistConfirm.why", { brand: BRAND_NAMES[p.brand] }),
  Body: (p) => <ConfirmLink id="waitlistConfirm" confirmUrl={p.confirmUrl} hours={p.hours} />,
  example: { confirmUrl: "https://www.example.com/api/waitlist/confirm?t=example" },
});
