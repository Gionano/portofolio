import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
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
  title: "Varel Giovano Aditama — Full-Stack Engineer",
  description:
    "An AI-powered, interactive portfolio showcasing full-stack engineering projects, skills, and experience. Built with Next.js, TypeScript, and Framer Motion.",
  keywords: [
    "portfolio",
    "full-stack",
    "engineer",
    "developer",
    "next.js",
    "react",
    "typescript",
  ],
  authors: [{ name: "Varel Giovano Aditama" }],
  openGraph: {
    title: "Varel Giovano Aditama — Full-Stack Engineer",
    description:
      "An AI-powered, interactive portfolio showcasing full-stack engineering projects.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
