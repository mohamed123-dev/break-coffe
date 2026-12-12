import "@fontsource-variable/dm-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./style.css";
export const metadata = {
  title: "Break Coffee — Menu | Tunis",
  description:
    "Explorez la carte de démonstration de Break Coffee à Tunis. Cafés, boissons, petit déjeuner et desserts.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
