import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Umroh Premium | Berizin Resmi Kemenag RI",
  description:
    "Wujudkan impian ibadah Umroh Anda bersama travel berizin resmi Kemenag RI. Layanan premium, hotel bintang 4-5 dekat Masjidil Haram, kepastian keberangkatan 100%.",
  keywords: "umroh, travel umroh, umroh murah, umroh terpercaya, kemenag, ibadah umroh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
