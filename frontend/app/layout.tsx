import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastProvider } from "@/components/ui/Toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResearchMind AI - AI-Powered Research Workspace",
  description: "Understand, compare, summarize, and generate literature reviews from scientific papers using advanced AI. Grounded answers, metadata extraction, and matrix comparison.",
  keywords: ["academic research", "AI research assistant", "literature review builder", "paper comparison matrix", "scientific analysis", "PDF parser", "RAG for papers"],
  authors: [{ name: "ResearchMind AI Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">
        <AuthProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

