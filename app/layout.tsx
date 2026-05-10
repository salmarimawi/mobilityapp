import type { Metadata } from "next";
import { Unbounded, DM_Sans, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

// Brand fonts per tokens/brand/Mode 1.tokens.json:
//   type.font-family.heading = "Unbounded"
//   type.font-family.body    = "outfit" → Google Fonts "Outfit"
//
// next/font's CSS variable names are aligned with the V2 token names
// (--font-heading, --font-body) so the className-applied font reference
// overrides the literal string from the token file via cascade specificity.
const unbounded = Unbounded({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Note: Figma export specifies "outfit" as the body family. We're overriding
// to DM Sans at the docs/app level per design preference. The token JSON
// (and therefore the docs Type page) still reads "outfit" — that's an
// intentional, flagged divergence; if DM Sans becomes canonical, update the
// Figma file's brand.type.font-family.body and re-export.
const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Mono kept for code/value display in the docs (token names, hex values).
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rehal · Design System",
  description: "One ride. Every mode. Picked for you. A multi-modal transportation design system and application.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${unbounded.variable} ${dmSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col"
        style={{ fontFamily: 'var(--font-body), system-ui, sans-serif' }}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
