import type { Metadata, Viewport } from "next";
import { DM_Sans, Fredoka, Space_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/ui/motion-provider";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const title = "Rudradeep Roy — UX / Product Designer";
const description =
  "Meet Rudradeep Roy, a UX / Product Designer, curious explorer and creative enthusiast. Explore his design journey, interests and approach to creating meaningful digital experiences.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_GB" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#F7F3E9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${dmSans.variable} ${spaceMono.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:border-2 focus:border-ink focus:bg-treasure focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
