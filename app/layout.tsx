import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import RouteProgress from "@/components/RouteProgress";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["700", "800", "900"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://jacketjunction.vercel.app"),
  title: { default: "Jacket Junction | Premium Rider Jackets Sri Lanka", template: "%s | Jacket Junction" },
  description: "Premium waterproof rider jackets in Sri Lanka. Rs. 2,950, Cash on Delivery, island-wide delivery in 3 days.",
  openGraph: { type: "website", siteName: "Jacket Junction", title: "Jacket Junction | Premium Rider Jackets Sri Lanka", description: "Rs. 2,950 rider jackets. Cash on Delivery, island-wide in 3 days.", images: ["/images/products/olive-green-jacket/front.webp"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col"><CartProvider><RouteProgress />{children}</CartProvider></body>
    </html>
  );
}
