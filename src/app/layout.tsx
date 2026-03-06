import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/global/CookieBanner";
import AIChatbot from "@/components/global/AIChatbot";
import ScrollToTop from "@/components/global/ScrollToTop";
import CursorGradient from "@/components/global/CursorGradient";
import Global3DBackground from "@/components/global/Global3DBackground";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://nexacoreitsol.com'),
  title: {
    default: "NexaCore | Elite Cybersecurity Solutions",
    template: "%s | NexaCore Cybersecurity"
  },
  description: "We secure SaaS, FinTech, and AI companies against modern cyber threats with offensive precision and defensive intelligence.",
  keywords: ["cybersecurity", "B2B security", "penetration testing", "SOC", "NOC", "M365 security", "VAPT", "managed detection and response", "enterprise security"],
  authors: [{ name: "NexaCore IT Solutions" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "NexaCore Cybersecurity",
    title: "NexaCore | Elite Cybersecurity Solutions",
    description: "Offensive Precision. Defensive Intelligence. Securing enterprise infrastructure.",
    images: [
      {
        url: "/og-image.jpg", // We'll need to assume this exists or create a placeholder mentally
        width: 1200,
        height: 630,
        alt: "NexaCore Cybersecurity Dashboard",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "NexaCore | Elite Cybersecurity Solutions",
    description: "Offensive Precision. Defensive Intelligence. Securing enterprise infrastructure.",
    images: ["/og-image.jpg"],
    creator: "@NexaCoreSec"
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground flex flex-col min-h-screen selection:bg-blue-500/30 selection:text-foreground`}>
        <CursorGradient />
        <Navbar />
        <main className="flex-grow flex flex-col relative z-10">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <AIChatbot />
        <ScrollToTop />
      </body>
    </html>
  );
}
