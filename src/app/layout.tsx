import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { DesktopSidebar } from "@/components/layout/desktop-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "TechDeck Toolkit",
  description: "An interactive toolkit for computer science and tech students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          "min-h-screen font-body antialiased"
        )}
      >
        <div className="relative flex min-h-screen w-full">
          <DesktopSidebar />
          <div className="flex flex-1 flex-col lg:pl-64">
            <SiteHeader />
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              {children}
            </main>
            <SiteFooter />
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
