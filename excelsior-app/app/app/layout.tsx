import { WorkspaceSidebar } from "./_components/workspace-sidebar";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <WorkspaceSidebar>{children}</WorkspaceSidebar>;
}
