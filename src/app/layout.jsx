import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/shared/layout/Header";
import Footer from "@/shared/layout/Footer";
import ScrollReveal from "@/shared/layout/ScrollReveal";
import { site } from "@/shared/data/site";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Arion Media Corp | Strategy and design that bring brands to life",
    template: "%s | Arion Media Corp",
  },
  description: site.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${space.variable} antialiased`}>
      <body className="min-h-screen">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <ScrollReveal />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
