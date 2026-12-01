import type { Metadata } from "next";
import { SiteNav } from "@/components/chrome/SiteNav";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { LayoutGridOverlay } from "@/components/dev/LayoutGridOverlay";
import { PAGE_WARP_BOOT_SCRIPT } from "@/lib/home/pageWarp";
import { NAV_ENTRANCE_BOOT_SCRIPT } from "@/lib/home/navEntrance";
import "./styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Stephen Jablonski",
    template: "%s — Stephen Jablonski",
  },
  description:
    "Brand design director. Case studies in brand architecture, identity systems, and the decisions set before execution.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: boot scripts set data-home-entrance / data-page-warp before hydrate
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
        <link rel="stylesheet" href="https://use.typekit.net/qgg2ijz.css" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(location.pathname==="/v1"||location.pathname==="/v1/"){document.documentElement.dataset.homeEntrance="pending"};${PAGE_WARP_BOOT_SCRIPT};${NAV_ENTRANCE_BOOT_SCRIPT}`,
          }}
        />
        <SiteNav />
        {children}
        <SiteFooter />
        <LayoutGridOverlay />
      </body>
    </html>
  );
}
