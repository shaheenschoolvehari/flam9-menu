import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b1b1b",
};

export const metadata: Metadata = {
  title: "FLAME 9 | Digital Menu — Vehari",
  description:
    "FLAME 9 Restaurant Digital Menu — Dine In, Take Away & Delivery at Main Peoples Colony Road, Vehari. Deals, Pizzas, Burgers, Pasta, Fries, Wraps & Wings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen antialiased selection:bg-[#d92027] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
