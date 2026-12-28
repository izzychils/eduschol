import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Request a demo",
  description:
    "Ask to see the Eduschol workspace: admissions, attendance, results, CBT, fees and the parent portal.",
  path: "/request-demo",
});

export default function RequestDemoLayout({ children }: { children: ReactNode }) {
  return children;
}
