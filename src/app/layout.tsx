import { ReactNode } from "react";
import { Open_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { Metadata } from "next";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InvoiceHub | My Invoices",
  description: "My Invoices",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${openSans.className} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
