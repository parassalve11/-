import "./globals.css";

import { THEME_BOOTSTRAP_SCRIPT } from "../src/lib/theme";

export const metadata = {
  title: "Swasthya AI — Understand Your Lab Reports",
  description:
    "Swasthya AI reads your pathology and sonography reports and explains them in your language, with diet, lifestyle, and follow-up guidance across six systems of care.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#141d20" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before first paint so a dark-mode user never
            sees a white flash while the bundle loads. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Tiro+Devanagari+Marathi&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
