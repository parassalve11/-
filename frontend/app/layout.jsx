import "./globals.css";

export const metadata = {
  title: "Swasthya — Understand Your Lab Reports",
  description: "Secure, plain-language pathology report explanations across six systems of care",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Tiro+Devanagari+Marathi&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
