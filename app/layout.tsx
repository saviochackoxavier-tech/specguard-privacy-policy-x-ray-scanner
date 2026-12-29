import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpecGuard — Privacy Policy X-Ray Scanner",
  description:
    "Instantly scan any Terms of Service or Privacy Policy for hidden risks. 100% local, zero data sent.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen bg-[#0d0f12] text-slate-300 antialiased">
        {children}
      </body>
    </html>
  );
}
