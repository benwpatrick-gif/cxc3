import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CODEXCROMA",
  description: "Digital détournement of archival manuscripts exploring the endurance of ruin.",
  openGraph: {
    title: "CODEXCROMA",
    description: "Digital détournement of archival manuscripts exploring the endurance of ruin.",
    type: "website"
  },
  metadataBase: new URL("https://codexcroma.example"), // replace on deploy
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
