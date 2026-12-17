import type { Metadata } from "next";
import { Pixelify_Sans } from "next/font/google";
import Navbar from "../components/Navbar";
import PixelCursor from "../components/PixelCursor";
import "./globals.css";

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixelify-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jacob's Personal Site",
  description: "A little next js site about me and my work.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${pixelifySans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PixelCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
