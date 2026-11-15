import type { Metadata } from "next";
import ApplicationsContent from "./ApplicationsContent";

export const metadata: Metadata = {
  title: "Applications + FAQs | YEP!",
  description:
    "Get involved with YEP! Explore college student opportunities, entrepreneurship programs, our curriculum, and frequently asked questions.",
};

export default function Page() {
  return <ApplicationsContent />;
}
