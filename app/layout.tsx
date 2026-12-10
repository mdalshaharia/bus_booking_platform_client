import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { PwaRegister } from "@/components/pwa-register";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bus Ticketing",
    template: "%s · Bus Ticketing",
  },
  description: "Book intercity bus tickets across Bangladesh.",
  applicationName: "Bus Ticketing",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className="antialiased">
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
