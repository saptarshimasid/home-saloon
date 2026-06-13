import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "LUXE SALON | Premium Mobile Salon & Beauty Concierge",
  description: "Experience unparalleled luxury and precision with curated salon services delivered directly to your private sanctuary.",
  keywords: "luxury salon, mobile beauty concierge, home salon services, bespoke styling, professional hair color, premier esthetician",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full scroll-smooth overflow-x-hidden`}>
      <head>
        <link rel="icon" href="https://img.icons8.com/ios-filled/50/705b3a/crown.png" type="image/png" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full bg-[#f9f9f8] text-[#1a1c1c] font-sans antialiased overflow-x-hidden selection:bg-[#cdb38b] selection:text-[#1a1c1c]">
        {children}
      </body>
    </html>
  );
}
