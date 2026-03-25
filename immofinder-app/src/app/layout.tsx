import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ImmoFinder",
  description: "Analyse rationnelle de biens immobiliers pour investisseurs"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
