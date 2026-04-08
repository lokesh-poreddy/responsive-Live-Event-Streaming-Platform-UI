import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "StreamVault — Live Event Platform",
  description:
    "Watch and engage with live events across tech, music, gaming, education, and art.",
  keywords: ["live streaming", "events", "tech", "music", "gaming"],
  openGraph: {
    title: "StreamVault — Live Event Platform",
    description: "Your hub for premium live events.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-body antialiased">
        <div className="relative min-h-screen">{children}</div>
      </body>
    </html>
  );
}
