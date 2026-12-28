import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion-provider";
import { PageTransition } from "@/components/page-transition";
import { ScrollProgress } from "@/components/scroll-progress";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080A0F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hk-labs.vercel.app"),
  title: {
    default: "HK Labs — Independent Digital Studio",
    template: "%s — HK Labs",
  },
  description:
    "HK Labs is an independent digital studio crafting high-contrast websites, interactive WebGL experiences, and modern web applications for growing businesses across the US and UK.",
  openGraph: {
    type: "website",
    siteName: "HK Labs",
    title: "HK Labs — Independent Digital Studio",
    description:
      "Bespoke digital products, kinetic interaction, and precision engineering for ambitious businesses.",
    url: "https://hk-labs.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "HK Labs — Independent Digital Studio",
    description:
      "Bespoke digital products, kinetic interaction, and precision engineering for ambitious businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const studioSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HK Labs",
  url: "https://hk-labs.vercel.app",
  description:
    "Independent digital studio designing and engineering websites, interactive experiences, and custom web applications for small and medium-sized businesses.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studioSchema) }}
        />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <ScrollProgress />
          <main id="main" tabIndex={-1}>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
