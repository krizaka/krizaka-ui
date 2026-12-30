import type { ReactNode } from "react";

import { WorkspaceShell } from "@/app/components/WorkspaceShell";

export default function WorkspaceGroupLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <WorkspaceShell locale="fr">{children}</WorkspaceShell>;
}
