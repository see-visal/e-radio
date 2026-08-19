import type { Metadata } from "next";

import { AmbientBrowser } from "@/components/library/AmbientBrowser";

export const metadata: Metadata = { title: "Categories" };

export default function Page() {
  return <AmbientBrowser />;
}
