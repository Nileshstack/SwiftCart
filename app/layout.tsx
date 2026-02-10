import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../lib/store";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Toaster } from "sonner";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SwiftCart",
  description: "Fast, reliable deliveries across campus",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppProvider>
          
          <Header />
          <main className="min-h-[60vh]">{children}</main>
           <Toaster richColors position="top-right" />
          <div className="mt-8">
            <Footer />
          </div>
        
        </AppProvider>
      </body>
    </html>
  );
}
