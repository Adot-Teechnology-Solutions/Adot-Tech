import type { Metadata } from "next";
import { Space_Grotesk, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { SoundscapeToggle } from "@/components/ui/SoundscapeToggle";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adot Technology Solutions | Engineering the Foundation of Your Success",
  description:
    "Adot Technology Solutions - Where nurturing innovation meets architectural excellence. We engineer clarity from complexity through reliable, scalable, and secure software solutions.",
  keywords: [
    "software development",
    "digital transformation",
    "custom software",
    "web development",
    "mobile apps",
    "system automation",
    "API development",
    "technology consulting",
  ],
  authors: [{ name: "Adot Technology Solutions" }],
  openGraph: {
    title: "Adot Technology Solutions | Technology with a Pulse",
    description:
      "Engineering the Foundation of Your Success. We nurture your ideas from infancy to enterprise scale.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adot Technology Solutions",
    description: "Engineering the Foundation of Your Success",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-body antialiased">
        <SmoothScrollProvider>
          <CustomCursor />
          <NoiseOverlay />
          <SoundscapeToggle />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
