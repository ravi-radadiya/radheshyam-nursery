import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Shree Radheshyam Farm & Nursery - Since 1972",
  description: "Producer and supplier of premium indoor, outdoor, rare collector plants, fruit trees, and landscape architecture projects in Gujarat, India.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable}`}>
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "var(--bg-warm)" }}>
        <Navbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
