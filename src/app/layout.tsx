import type { Metadata } from "next";
import "../styles/globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Toaster } from "@/components/ui/toaster";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export const metadata: Metadata = {
  title: "URL Shortener | Fast & Simple Link Shortening",
  description: "A simple and elegant URL shortener with click analytics. Track clicks, device types, and manage all your short links in one place.",
  keywords: ["url shortener", "link shortener", "short url", "analytics", "click tracking"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-primary focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <ErrorBoundary>
          <div className="flex min-h-screen flex-col">
            <Navigation />
            <main id="main-content" className="flex-1 container mx-auto px-4 py-6 pb-20 md:pb-6">
              {children}
            </main>
          </div>
          <Toaster />
        </ErrorBoundary>
      </body>
    </html>
  );
}
