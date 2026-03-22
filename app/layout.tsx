import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "DataBound — AI Solutions for Modern Business",
    template: "%s — DataBound",
  },
  description:
    "DataBound builds intelligent chatbots, automations, and web applications that solve real problems in insurance and beyond.",
  metadataBase: new URL("https://databound.ca"),
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "DataBound",
    title: "DataBound — AI Solutions for Modern Business",
    description:
      "DataBound builds intelligent chatbots, automations, and web applications that solve real problems in insurance and beyond.",
    url: "https://databound.ca",
  },
  twitter: {
    card: "summary_large_image",
    title: "DataBound — AI Solutions for Modern Business",
    description:
      "AI-powered tools for insurance brokerages. Smarter underwriting, faster workflows, real results.",
  },
  other: {
    "theme-color": "#6366F1",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-bg text-ink font-body antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
