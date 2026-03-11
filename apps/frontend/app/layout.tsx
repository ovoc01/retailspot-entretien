import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AdTech Platform",
  description: "Gestion de campagnes publicitaires",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-900 font-sans antialiased">
        <div className="min-h-screen flex flex-col">
          {/* Barre de navigation */}
          <header className="bg-blue-600 text-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold tracking-tight">
                AdTech Admin
              </Link>
              <nav className="space-x-6">
                <Link href="/" className="hover:text-blue-200 transition">
                  Dashboard
                </Link>
                <Link
                  href="/campaigns"
                  className="hover:text-blue-200 transition"
                >
                  Campagnes
                </Link>
                <Link
                  href="/campaigns/create"
                  className="bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-blue-50 transition"
                >
                  + Nouvelle Campagne
                </Link>
              </nav>
            </div>
          </header>

          {/* Contenu principal */}
          <main className="container mx-auto px-4 py-8 flex-grow">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
