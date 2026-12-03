import type { Metadata, Viewport } from "next";
import {
  Anton,
  Barlow_Condensed,
  Bebas_Neue,
  DM_Sans,
  IBM_Plex_Mono,
  Orbitron,
  Pacifico,
} from "next/font/google";
import { AdNetworkScripts } from "@/components/ads/ad-network-scripts";
import { buildMetadata } from "@/lib/seo/metadata";
import { GoogleAnalytics } from "@/components/seo/google-analytics";
import "./globals.css";

const ADSENSE_CLIENT_ID = "ca-pub-1659905027547791";

const display = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: true,
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
});

const sans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const mono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

const script = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  ...buildMetadata(),
  other: {
    "google-adsense-account": "ca-pub-1659905027547791",
  },
};

export const viewport: Viewport = {
  themeColor: "#03040a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${anton.variable} ${bebas.variable} ${orbitron.variable} ${sans.variable} ${mono.variable} ${script.variable}`}
      data-theme="dark"
    >
      {/* Raw head script so AdSense crawlers see a literal <script src> (next/script is often missed). */}
      <head>
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
      </head>
      <body
        className="min-h-dvh bg-background text-foreground antialiased"
        suppressHydrationWarning
      >
        <GoogleAnalytics />
        {children}
        <AdNetworkScripts />
      </body>
    </html>
  );
}
