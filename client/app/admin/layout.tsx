// TODO: implement this component/page
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team Leader Management System",
  description: "Team Leader Management System v1.0",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div lang="en">
      <div>{children}</div>
    </div>
  );
}
