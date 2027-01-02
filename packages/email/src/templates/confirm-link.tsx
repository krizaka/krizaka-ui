import { z } from "zod";

import { Button, FallbackLink, Heading, Signature, Text } from "../components";
import { useEmail } from "../context";
import { baseSchema, httpsUrl } from "../schema";

/** What the email of a double opt-in takes: the link to open, and how long it lives. */
export const confirmLinkSchema = baseSchema.extend({
  confirmUrl: httpsUrl,
  hours: z.number().int().min(1).max(168).default(48),
});

interface ConfirmLinkProps {
  /** The template whose words are said. */
  id: "newsletterConfirm" | "waitlistConfirm";
  confirmUrl: string;
  hours: number;
}

/** The double opt-in, for a list of any kind: one button, its life, the link small underneath, and nobody on the list until it is clicked. */
export function ConfirmLink({ id, confirmUrl, hours }: Readonly<ConfirmLinkProps>) {
  const { t, theme } = useEmail();
  return (
    <>
      <Heading>{t(`${id}.heading`)}</Heading>
      <Text>{t("common.hello")}</Text>
      <Text>{t(`${id}.body`, { brand: theme.name })}</Text>
      <Button href={confirmUrl}>{t(`${id}.button`)}</Button>
      <Text muted small>
        {t(`${id}.expiry`, { hours })}
      </Text>
      <FallbackLink href={confirmUrl} />
      <Text muted small>
        {t(`${id}.ignore`)}
      </Text>
      <Signature />
    </>
  );
}
