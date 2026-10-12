import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartCatalogSync } from "@/components/cart/CartCatalogSync";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ToastProvider } from "@/components/ui/Toast";

const displayFont = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const bodyFont = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://vaylencommerce.com"),
  title: "Vaylen Commerce — Functional Beverages & Drink Mixes",
  description: "Functional beverages engineered for hydration, focus, recovery, and gut health. Electrolyte mixes, adaptogen lattes, wellness supplements, and mushroom coffee.",
  openGraph: { title: "Vaylen Commerce — Functional Beverages & Drink Mixes", description: "Functional beverages engineered for hydration, focus, recovery, and gut health.", type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)]">
        <ToastProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <CartCatalogSync />
          <CookieBanner />
          <div className="noise-overlay" />
        </ToastProvider>
      </body>
    </html>
  );
}
