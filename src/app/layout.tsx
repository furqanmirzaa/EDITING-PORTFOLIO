import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FurqanCuts — Professional Video Editor Portfolio",
  description:
    "Professional video editor specializing in cinematic storytelling, commercial content, color grading, motion graphics, and visual experiences.",
  keywords: [
    "video editor",
    "portfolio",
    "cinematic",
    "post-production",
    "color grading",
    "motion graphics",
    "commercial editing",
    "film editing",
  ],
  openGraph: {
    title: "FurqanCuts — Professional Video Editor",
    description:
      "Crafting cinematic stories frame by frame. View my portfolio of commercials, films, documentaries, and digital content.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
