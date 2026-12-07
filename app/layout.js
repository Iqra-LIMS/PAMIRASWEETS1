import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import CartProvider from "../components/CartProvider";
import Header from "../components/Header";
import CartDrawer from "../components/CartDrawer";
import PricesProvider from "../components/PricesProvider";
import { getPrices } from "../lib/pricestore.js";

export const dynamic = "force-dynamic"; // prices come from the database

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display" });
const body = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-body" });

// runs before the page paints, so there is no flash of the wrong theme
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("pamira-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export const metadata = {
  title: "PAMIRA | A Little Sweet Luxury in Every Gift",
  description: "Stuffed dates in moon, flower and heart shapes, dipped in chocolate and packed in curated gift boxes.",
};

export default async function RootLayout({ children }) {
  const prices = await getPrices();
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} /></head>
      <body>
        <PricesProvider prices={prices}>
          <CartProvider>
            <Header />
            {children}
            <CartDrawer />
          </CartProvider>
        </PricesProvider>
      </body>
    </html>
  );
}
