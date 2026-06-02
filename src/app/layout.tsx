import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BCA (Bakso Cilok Ayam) – Cilok Kuah Hangat Rp1.000",
  description:
    "Bakso cilok ayam, tahu putih, dan tahu kuning keliling. Hangat, gurih, dan hanya Rp1.000 per biji. Bebas pilih sesuai selera. Tanya lokasi sekarang!",
  keywords: [
    "bakso cilok ayam",
    "cilok kuah",
    "tahu putih",
    "tahu kuning",
    "jajanan keliling",
    "UMKM",
    "makanan murah",
    "Indonesia",
  ],
  openGraph: {
    title: "BCA (Bakso Cilok Ayam) – Cilok Kuah Hangat Rp1.000",
    description:
      "Bakso cilok ayam, tahu putih, dan tahu kuning keliling. Hangat, gurih, dan hanya Rp1.000 per biji.",
    type: "website",
    locale: "id_ID",
    siteName: "BCA (Bakso Cilok Ayam)",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = "width=device-width, initial-scale=1";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
