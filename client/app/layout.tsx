import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "ResumeAI — Smart Resume Analyzer & Job Matcher",
  description:
    "Upload your resume, get an instant ATS score, and match against job descriptions with AI-powered insights.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <ThemeProvider>
          {/* Ambient background orbs */}
          <div className="orb orb-1" aria-hidden="true" />
          <div className="orb orb-2" aria-hidden="true" />
          <div className="bg-noise" aria-hidden="true" />

          <NavBar />
          <main className="page-wrapper">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
