import type { ReactNode } from "react";

import { PageShell } from "@/app/components/PageShell";

export default function HomeGroupLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <PageShell locale="en">{children}</PageShell>;
}
