import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import ScrollProgress from "@/components/shared/ScrollProgress";

export const metadata: Metadata = {
  title: "FoodBridge — Rescue Food. Feed Lives. Build Hope.",
  description: "FoodBridge connects restaurants, farms, and communities to turn food waste into hope. Join 1,200+ volunteers fighting hunger across India.",
  keywords: "food rescue, NGO India, hunger relief, food donation, volunteer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
