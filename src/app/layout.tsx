import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/shared/components/theme-provider";
import Providers from "@/lib/providers";
import { Toaster } from "@/shared/components/ui/sonner";
import { ConsoleLogo } from "@/shared/components/console-logo";
import { MobileAppClass } from "@/shared/components/mobile-app-class";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: "coop.",
  description:
    "A home for the projects you care about and the people you make them with.",
};

const roobert = localFont({
  src: "../fonts/RoobertTRIALVF-BF67243fd545701.ttf",
  variable: "--font-roobert",
  weight: "100 900",
  style: "normal",
  preload: false,
});

const ppNeueMontreal = localFont({
  src: [
    {
      path: "../fonts/ppneuemontreal-thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../fonts/ppneuemontreal-book.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/ppneuemontreal-medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/ppneuemontreal-bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-pp-neue-montreal",
  style: "normal",
  preload: false,
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`bg-background ${roobert.variable} ${ppNeueMontreal.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="antialiased">
        <MobileAppClass />
        <ConsoleLogo />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Providers>{children}</Providers>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
