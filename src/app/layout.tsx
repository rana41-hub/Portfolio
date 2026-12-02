import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { WireframeSwarmLayer } from "@/components/effects/WireframeSwarmLayer";
import { AgenticProvider } from "@/context/AgenticContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://rana-pratap-singh-portfolio.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "Rana Pratap Singh — Full Stack Developer",
  description:
    "Portfolio of Rana Pratap Singh — Full Stack Developer in Lucknow, India building scalable systems, resilient APIs, and applied AI applications.",
  openGraph: {
    title: "Rana Pratap Singh — Full Stack Developer",
    description:
      "Engineering low-latency full-stack systems, compliant FinTech APIs, and applied AI platforms.",
    url: siteUrl,
    type: "website",
    images: [
      {
        url: "/images/profile.png",
        width: 1359,
        height: 2643,
        alt: "Rana Pratap Singh — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rana Pratap Singh — Full Stack Developer",
    description:
      "Full Stack Developer in Lucknow, India building scalable systems & AI apps.",
    images: ["/images/profile.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased" suppressHydrationWarning>
        <Script id="agentic-motion-init" strategy="beforeInteractive">
          {`if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-agentic');}`}
        </Script>
        <AgenticProvider>
          <WireframeSwarmLayer />
          {children}
        </AgenticProvider>
      </body>
    </html>
  );
}
