import type { Metadata } from "next";
import { BeallsCaseStudy } from "@/components/case-study/BeallsCaseStudy";

export const metadata: Metadata = {
  title: "Bealls",
  description:
    "One gesture, three brands. An arch that lets a $2B retail group hold three genuinely distinct banners together.",
};

export default function BeallsPage() {
  return <BeallsCaseStudy />;
}
