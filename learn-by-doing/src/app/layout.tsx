import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEARN BY DOING — Close the Skills Gap",
  description:
    "AI-powered career coaching, real-world skills assessment, and practical learning resources for students and young professionals. Close the skills gap with LEARN BY DOING.",
  keywords:
    "career coaching, skills development, AI coach, CV writing, interview preparation, career training, learn by doing",
  authors: [{ name: "LEARN BY DOING" }],
  openGraph: {
    title: "LEARN BY DOING — Close the Skills Gap",
    description:
      "AI-powered career coaching, real-world skills assessment, and practical learning resources.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
