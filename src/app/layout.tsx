import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CARZARO | The Automotive Community",
  description: "Discover vehicles, share your passion and connect with the automotive community.",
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
