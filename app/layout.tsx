import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MiniMind - Simple Task & Note Manager",
  description: "A clean and simple productivity app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
