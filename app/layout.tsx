import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MUDRA — One Platform. Smarter Business. Better Growth.",
  description: "Mudra brings CRM, AI automation and business analytics together in one connected platform.",
  metadataBase: new URL("https://www.mudracrm.in"),
  openGraph: {
    title: "MUDRA — CRM + Analytics + Innovation",
    description: "One platform. Smarter business. Better growth.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
