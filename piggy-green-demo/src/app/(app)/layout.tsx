import type { ReactNode } from "react";
import Link from "next/link";
import "../styles/globals.css";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="border-b border-white/10">
          <div className="container flex items-center justify-between">
            <Link href="/dashboard" className="text-xl font-bold">🐷 Piggy Green</Link>
            <nav className="flex gap-3">
              <Link className="btn-ghost" href="/dashboard">Dashboard</Link>
              <Link className="btn-ghost" href="/missions">Missões</Link>
              <Link className="btn-ghost" href="/rewards">Recompensas</Link>
            </nav>
          </div>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="container text-sm opacity-70 py-8">
          Piggy Green • Demo MVP (sem login/banco) • © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
