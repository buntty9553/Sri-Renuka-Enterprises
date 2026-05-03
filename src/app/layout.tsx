import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sri Renuka Enterprises - Biodegradable Areca Leaf Plates",
  description:
    "Premium eco-friendly biodegradable areca leaf plates for wholesale and retail. Manufactured in Hyderabad, Telangana.",
  keywords:
    "areca leaf plates, biodegradable, eco-friendly, wholesale, retail, Hyderabad",
  authors: [{ name: "Sri Renuka Enterprises" }],
  creator: "Sri Renuka Enterprises",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://srirenuka.com",
    title: "Sri Renuka Enterprises - Biodegradable Areca Leaf Plates",
    description: "Premium eco-friendly biodegradable areca leaf plates",
    siteName: "Sri Renuka Enterprises",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2d5016" />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
