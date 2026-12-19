import "./style.css";
import { d } from "./data";
export const metadata = {
  title: d.name + " | Vietnamese Restaurant in Milpitas, CA",
  description:
    "Discover Southern Vietnamese broken rice, grilled pork chops, phở, and hủ tiếu at " +
    d.name +
    " in Milpitas, California. Explore our menu and get directions.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: d.name,
              address: d.address,
              telephone: d.phone,
              servesCuisine: "Vietnamese",
              priceRange: d.range,
              hasMap: d.maps,
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
