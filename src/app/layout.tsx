import type { Metadata } from "next";
import "./globals.css";
import "./assistant.css";
import { Footer, Navbar, PrintAssistant } from "@/components/site";

export const metadata: Metadata = {
  title: { default: "AMSG — All Printing Solutions", template: "%s | AMSG" },
  description: "Professional printing and packaging solutions, with in-house production capabilities and a quality-focused approach.",
  openGraph: {
    title: "AMSG — All Printing Solutions",
    description: "Bringing brands to life through print.",
    type: "website",
    images: [{ url: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=85", width: 1200, height: 630, alt: "Illustrative printing production image — replace with AMSG photo" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Navbar /><main id="main">{children}</main><Footer /><PrintAssistant /></body></html>;
}
