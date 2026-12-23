import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atelier Blanche — Luxury Unisex Hair & Grooming Studio, Mumbai",
  description:
    "Bespoke unisex hair studio in Bandra West, Mumbai. Precision cuts, fades, balayage, Ayurvedic scalp spa, beard sculpting, and bridal & groom artistry.",
  keywords: [
    "Atelier Blanche",
    "unisex salon Mumbai",
    "luxury hair salon Bandra West",
    "balayage India",
    "mens grooming Mumbai",
    "bridal and groom hair studio",
  ],
  openGraph: {
    title: "Atelier Blanche — Luxury Unisex Hair & Grooming Studio",
    description:
      "Expert colour. Effortless style. Tailored grooming for women and men in Bandra West, Mumbai.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Raleway:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <div className="editorial-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
