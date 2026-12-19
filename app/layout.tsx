import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { author, siteName, siteUrl } from "./data/metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prateek Chachra, Senior Software Engineer",
    template: "%s · Prateek Chachra",
  },
  description:
    "Senior software engineer with 10+ years in React Native, React and TypeScript. Performance, observability and mobile architecture for enterprise apps.",
  keywords: [
    "React Native",
    "React",
    "TypeScript",
    "Expo",
    "Node.js",
    "GraphQL",
    "Datadog",
    "mobile architecture",
    "Prateek Chachra",
  ],
  authors: [author],
  creator: author.name,
  publisher: author.name,
  alternates: {
    types: { "application/rss+xml": `${siteUrl}/feed.xml` },
  },
  /**
   * The defaults are index/follow, but the three max- directives are not on by
   * default and they are the ones that matter: without them Google truncates
   * the snippet and shows a thumbnail instead of the OG card.
   */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: "Prateek Chachra, Senior Software Engineer",
    description:
      "10+ years in React Native, React and TypeScript. Cut app startup from 608 ms to 127 ms; built Datadog tracing that pinpoints bugs to the exact line.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prateek Chachra, Senior Software Engineer",
    description:
      "10+ years in React Native, React and TypeScript. Performance, observability and mobile architecture.",
  },
};

/**
 * Applies the saved theme before first paint.
 *
 * Without this the page renders at the system preference and then snaps to the
 * stored choice once React hydrates, which is a visible flash on every single
 * navigation. Kept tiny and dependency free because it blocks rendering.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} grid-backdrop antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
