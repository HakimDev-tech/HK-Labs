import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const viewport: Viewport = {
  themeColor: "#F4F1EA",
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
    "HK Labs is an independent digital studio designing and engineering clear, reliable websites, interactive experiences, and custom web applications for growing businesses.",
  openGraph: {
    type: "website",
    siteName: "HK Labs",
    title: "HK Labs — Independent Digital Studio",
    description:
      "Design intelligence and technical precision for service businesses and founders across the US and UK.",
    url: "https://hk-labs.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "HK Labs — Independent Digital Studio",
    description:
      "Design intelligence and technical precision for service businesses and founders across the US and UK.",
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
    "Independent digital studio designing and engineering websites, interactive experiences, and web applications for small and medium-sized businesses.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studioSchema) }}
        />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
