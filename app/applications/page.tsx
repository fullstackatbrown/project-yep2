import type { Metadata } from "next";
import ApplicationsContent from "./ApplicationsContent";
import { getApplicationsPage } from "./applications-data";

export const metadata: Metadata = {
  title: "Applications + FAQs | YEP!",
  description:
    "Get involved with YEP! Explore college student opportunities, entrepreneurship programs, our curriculum, and frequently asked questions.",
};

// Re-fetch from Cosmic at most once a minute, so edits in the dashboard show up quickly
// without hitting Cosmic on every visit.
export const revalidate = 60;

export default async function Page() {
  return <ApplicationsContent content={await getApplicationsPage()} />;
}
