import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Arun Kumar S | Software Developer";
const description =
  "Software Developer with 4 years of experience building scalable web applications with React.js, Next.js, TypeScript and Redux.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your live domain so share images get absolute URLs
  // (on Vercel, Next.js falls back to the production URL automatically).
  ...(process.env.NEXT_PUBLIC_SITE_URL && { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }),
  title,
  description,
  // og:image / twitter:image come from src/app/opengraph-image.tsx
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Arun Kumar S",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Dark by default; the script below switches to light only if the visitor chose it before
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
