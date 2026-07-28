import "./globals.css";

export const metadata = {
  title: "TrackStage — Suivi de candidatures",
  description: "Application de suivi de candidatures de stage",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
