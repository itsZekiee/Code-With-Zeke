import type { Metadata, Viewport } from "next";
import { Anton, Caveat, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { MotionProvider } from "@/components/chrome/MotionProvider";
import { BrowserShell } from "@/components/chrome/BrowserShell";
import { Footer } from "@/components/chrome/Footer";
import { SITE_PROFILE } from "@/lib/fallback-data";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_PROFILE.brandName} — ${SITE_PROFILE.fullName} | ${SITE_PROFILE.roleTitle}`,
    template: `%s · ${SITE_PROFILE.brandName}`,
  },
  description: SITE_PROFILE.subheadline,
  icons: {
    icon: "/images/code-with-zeke-icon.png",
    shortcut: "/images/code-with-zeke-icon.png",
    apple: "/images/code-with-zeke-icon.png",
  },
  openGraph: {
    title: `${SITE_PROFILE.brandName} — ${SITE_PROFILE.roleTitle}`,
    description: SITE_PROFILE.subheadline,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <html
      lang="en"
      className={`${anton.variable} ${jakarta.variable} ${jetbrains.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[var(--pastel-yellow)] selection:text-[var(--ink-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <div className="mx-auto max-w-[1440px] px-1.5 py-2 sm:px-3 sm:py-4">
            <BrowserShell>
              <main id="main-content" className="min-h-[75vh]">
                {children}
              </main>
              <Footer />
            </BrowserShell>
          </div>
        </MotionProvider>

        {plausibleDomain ? (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
