import type { Metadata, Viewport } from "next";
import { SmileLight } from "@/components/SmileLight";
import { doctor } from "@/lib/doctor";

/*
 * Creative alternative to /smile-check/ for the clinic banner. Still a
 * concept: kept out of the sitemap, the navigation and search until chosen.
 */

export const metadata: Metadata = {
  title: `Smile Light | ${doctor.clinic}, Vashi`,
  description:
    "Five dental problems are hiding in the dark. Move the light, find them, and see which ones sound like you.",
  alternates: { canonical: "/smile-light/" },
  robots: { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: "#061f1b" };

export default function SmileLightPage() {
  return <SmileLight />;
}
