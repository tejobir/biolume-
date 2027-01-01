import type { Metadata } from "next";
import { SmileCheck } from "@/components/SmileCheck";
import { doctor, siteUrl } from "@/lib/doctor";

/*
 * Destination of the QR code printed on the clinic banner, which encodes
 * /smile-check/?from=banner. Never rename or redirect this route once the
 * banner is printed.
 */

const title = `60-Second Smile Check | ${doctor.clinic}, Vashi`;
const description =
  "Tap where it hurts, or what you'd change about your smile. See what it could be and how soon to get it checked at Biolume Dental Care in Vashi. No sign-up.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/smile-check/" },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/smile-check/`,
    siteName: doctor.clinic,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/biolume-social-share.jpg",
        width: 4500,
        height: 4500,
        alt: doctor.clinic,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/biolume-social-share.jpg"],
  },
};

export default function SmileCheckPage() {
  return <SmileCheck />;
}
