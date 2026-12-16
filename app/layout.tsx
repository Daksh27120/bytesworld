import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bytesworld.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BytesWorld | Innovating Technology. Empowering Tomorrow.",
    template: "%s | BytesWorld",
  },
  description:
    "BytesWorld is a modern IT company focused on software development, emerging technologies, digital solutions, and practical technology education.",
  keywords: [
    "BytesWorld",
    "Software Development",
    "Web Development",
    "AI Solutions",
    "Cloud Computing",
    "UI/UX Design",
    "Technology Internships",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "BytesWorld",
    title: "BytesWorld | Innovating Technology. Empowering Tomorrow.",
    description:
      "Modern software applications, intelligent digital solutions, and practical technology education.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BytesWorld | Innovating Technology. Empowering Tomorrow.",
    description:
      "Modern software applications, intelligent digital solutions, and practical technology education.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
