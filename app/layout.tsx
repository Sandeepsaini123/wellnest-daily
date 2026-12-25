import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Practical, easy-to-understand guides on gut health, oral care, blood sugar support and everyday wellness.",
  openGraph: { siteName: SITE.name, type: "website" },
  twitter: { card: "summary_large_image" },
  other: { "p:domain_verify": "9b4ea1222f9dbc167e8f6599cad3cb06" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
