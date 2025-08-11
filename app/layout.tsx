import "./globals.css";

export const metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || "PokéDeck Suggester",
  description: "Organic Pokémon deck suggestions from your own collection"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-8 space-y-6">
          <header className="flex items-center justify-between">
            <h1 className="h1">{process.env.NEXT_PUBLIC_APP_NAME || "PokéDeck Suggester"}</h1>
            <span className="badge">MVP</span>
          </header>
          {children}
          <footer className="text-center text-xs text-slate-500 py-8">
            Built with Next.js + Prisma • Organic DB (user-uploaded cards only)
          </footer>
        </div>
      </body>
    </html>
  );
}
