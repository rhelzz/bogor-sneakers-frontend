import type { Metadata } from "next";
import { Barlow_Condensed, Urbanist } from "next/font/google";
import "./globals.css";

const headingFont = Barlow_Condensed({
  variable: "--font-barlow",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const bodyFont = Urbanist({
  variable: "--font-urbanist",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bogor-Sneakers | Premium Sneaker Collection",
  description:
    "Explore premium sneaker collections for Men, Women, and Kids. Shop exclusive Air Jordan releases, trending styles, and authentic sneakers at Bogor-Sneakers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
