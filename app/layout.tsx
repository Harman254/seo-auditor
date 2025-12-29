import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SEO Auditor - Free Website SEO Analysis Tool",
  description: "Get a comprehensive SEO audit of your website in seconds. Analyze technical SEO, performance, content quality and get AI-powered recommendations.",
  keywords: ["SEO", "audit", "website analysis", "SEO checker", "free SEO tool"],
};

import { ThemeProvider } from "./components/theme-provider";
import { Navbar } from "./components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <div className="pt-[72px]">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
