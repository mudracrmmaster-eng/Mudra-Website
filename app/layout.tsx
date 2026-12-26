import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MUDRA — One Platform. Smarter Business. Better Growth.",
  description: "Mudra brings CRM, AI automation and business analytics together in one connected platform.",
  metadataBase: new URL("https://www.mudracrm.in"),
  icons: {
    icon: [{ url: "/images/branding/mudra-tab.png", type: "image/png", sizes: "96x96" }],
    shortcut: ["/images/branding/mudra-tab.png"],
    apple: [{ url: "/images/branding/mudra-touch.png", type: "image/png", sizes: "180x180" }]
  },
  openGraph: {
    title: "MUDRA — CRM + Analytics + Innovation",
    description: "One platform. Smarter business. Better growth.",
    type: "website"
  }
};

// Runs before first paint: shows the loading screen on the first visit of a session and on reload.
// The timer removes it if the page's scripts never start.
const loaderScript = `(function(r){var s=true;try{var n=performance.getEntriesByType("navigation")[0];s=!sessionStorage.mudra||!!n&&n.type==="reload";sessionStorage.mudra="1"}catch(e){}if(!s)return;r.classList.add("mudra-loading");setTimeout(function(){if(r.classList.contains("mudra-loading")){r.classList.remove("mudra-loading");dispatchEvent(new Event("mudra:open"))}},9000)})(document.documentElement)`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{ __html: loaderScript }} />{children}</body></html>;
}
