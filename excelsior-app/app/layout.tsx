import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  weight: ["400", "700"],
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Project Excelsior",
  description: "An AI Agent designed to genrate HBC School-based projects",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.className} antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
