import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meadow Bay Villages - Ownership Quiz",
  description: "Discover your perfect holiday home ownership journey with Meadow Bay Villages",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
