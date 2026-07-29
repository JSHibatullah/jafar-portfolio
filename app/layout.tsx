import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ja'far Shodiq Hibatullah — Portfolio",
  description:
    "Portfolio Ja'far Shodiq Hibatullah, mahasiswa Teknologi Informasi UGM, peneliti muda, dan pengembang produk teknologi.",
  icons: {
    icon: "/jafar-profile.png",
    shortcut: "/jafar-profile.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
