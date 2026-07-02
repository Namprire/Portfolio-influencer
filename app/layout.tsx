import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nam Pham — Tech Creator & UGC",
  description:
    "Short-form sponsored content, UGC, and creative concepts for technology and AI brands.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
