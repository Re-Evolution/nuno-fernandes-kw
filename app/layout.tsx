import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nunofernandes.kw.pt"),
  robots: { index: true, follow: true },
  // Ícone do browser: gerido automaticamente pelo ficheiro /app/icon.jpg
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={`${geist.variable} antialiased`}>
      <head>
        <meta name="theme-color" content="#E2001A" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="bg-white text-[#1A1A1A]">{children}</body>
    </html>
  );
}
