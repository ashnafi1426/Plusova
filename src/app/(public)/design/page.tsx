import type { Metadata } from "next";
import { DesignShowcase } from "./DesignShowcase";

export const metadata: Metadata = {
  title: "Design System Preview",
  robots: { index: false, follow: false },
};

export default function DesignPage() {
  return <DesignShowcase />;
}
