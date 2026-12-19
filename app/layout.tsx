import "@fontsource/italiana/latin.css";
import "@fontsource/mrs-saint-delafield/latin.css";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./style.css";
export const metadata = {
  title: "Mozart Coffee — Menu | Radès",
  description:
    "Explorez la carte de démonstration de Mozart Coffee à Radès. Cafés, boissons, petit déjeuner et desserts.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
