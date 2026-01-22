import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Timbangan Sawit",
  description: "Sistem manajemen timbangan kelapa sawit yang modern, akurat, dan efisien",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
        style={{ fontFamily: 'Inter, Arial, sans-serif' }}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
