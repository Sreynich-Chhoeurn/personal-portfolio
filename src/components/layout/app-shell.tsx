import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return <div className="flex min-h-screen flex-col bg-white">{children}</div>;
}
