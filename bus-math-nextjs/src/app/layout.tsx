import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { StudyDataProvider } from "@/contexts/StudyDataContext";

const inter = localFont({
  src: [{ path: "./fonts/Inter.woff2", weight: "300 700" }],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: "Arial",
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/IBMPlexMono-400.woff2", weight: "400" },
    { path: "./fonts/IBMPlexMono-500.woff2", weight: "500" },
    { path: "./fonts/IBMPlexMono-600.woff2", weight: "600" },
    { path: "./fonts/IBMPlexMono-700.woff2", weight: "700" },
  ],
  variable: "--font-data",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Math for Business Operations: Applied Accounting with Excel",
  description: "Transform business education with interactive, project-based learning and real-world Excel applications.",
  authors: [{ name: "Daniel Bodanske" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

/** @returns The shared site layout around the current page. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${inter.variable.replace("--font-body", "--font-display")} ${ibmPlexMono.variable} antialiased font-body font-light bg-background text-foreground`}
      >
        <StudyDataProvider>
          <Header />
          <main className="flex-1">{children}</main>
        </StudyDataProvider>
      </body>
    </html>
  );
}
