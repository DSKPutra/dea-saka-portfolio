import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";

export const metadata: Metadata = {
  title: {
    default: "Dea Saka Kurnia Putra | Cybersecurity, Cryptography & Web3",
    template: "%s | Dea Saka Kurnia Putra",
  },
  description:
    "The digital identity ecosystem of Dea Saka Kurnia Putra, spanning industrial cybersecurity governance, cryptographic systems, Web3 architecture, and ecosystem leadership.",
  keywords: [
    "Dea Saka Kurnia Putra",
    "Industrial Cybersecurity",
    "Cryptography",
    "Web3",
    "Blockchain Architect",
    "Ecosystem Leader",
    "Speaker",
    "Indonesia",
  ],
  authors: [{ name: "Dea Saka Kurnia Putra" }],
  creator: "Dea Saka Kurnia Putra",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://deasaka.dev",
    title: "Dea Saka Kurnia Putra | Cybersecurity, Cryptography & Web3",
    description:
      "A cinematic command-surface portfolio for industrial cybersecurity, cryptography, Web3, and ecosystem leadership.",
    siteName: "Dea Saka Kurnia Putra Digital Identity Ecosystem",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dea Saka Kurnia Putra | Cybersecurity, Cryptography & Web3",
    description: "A cinematic portfolio for cyber governance, cryptographic systems, and Web3 leadership.",
    creator: "@deasaka",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-[#07111f] text-[#f8fafc]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
