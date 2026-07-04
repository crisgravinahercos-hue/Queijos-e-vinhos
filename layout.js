import "./globals.css";

export const metadata = {
  title: "Queijos & Vinhos — Pastoral Familiar",
  description: "Sorteio de brindes do evento Queijos & Vinhos da Pastoral Familiar",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen font-body">
        <header className="bg-pastoral-blueDark text-white py-4 px-6 shadow-sm">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <span className="font-display text-lg tracking-wide">
              Queijos & Vinhos
            </span>
            <span className="text-xs text-pastoral-gold font-semibold uppercase tracking-wider">
              Pastoral Familiar
            </span>
          </div>
        </header>
        <main className="max-w-3xl mx-auto px-4 py-8">{children}</main>
        <footer className="text-center text-xs text-pastoral-navy/60 py-8">
          Pastoral Familiar · Todo o valor arrecadado apoia as atividades da comunidade.
        </footer>
      </body>
    </html>
  );
}
