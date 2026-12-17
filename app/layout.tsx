import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const publicBasePath =
  process.env.GITHUB_ACTIONS === "true" ? "/jafar-portfolio" : "";

export const metadata: Metadata = {
  title: "Ja'far Shodiq Hibatullah — Portfolio",
  description:
    "Portofolio Ja'far Shodiq Hibatullah, mahasiswa Teknologi Informasi UGM. Riset, pengembangan produk digital, serta 40 penghargaan dan capaian pada 2022–2026.",
  icons: {
    icon: `${publicBasePath}/jafar-profile.png`,
    shortcut: `${publicBasePath}/jafar-profile.png`,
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
