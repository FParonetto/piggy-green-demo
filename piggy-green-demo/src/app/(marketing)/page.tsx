import "../styles/globals.css";
import Link from "next/link";

export default function Marketing() {
  return (
    <main className="container">
      <div className="card">
        <h1>🐷💚 Piggy Green</h1>
        <p className="mb-6 text-lg max-w-2xl">
          Economize jogando e conquiste suas metas financeiras. Transforme cada desafio
          cumprido em pontos, recompensas reais e evolução do seu Piggy.
        </p>
        <div className="flex gap-3">
          <Link className="btn" href="/dashboard">Entrar no demo</Link>
          <a className="btn-ghost" href="mailto:hello@piggy.green">Quero ser parceiro</a>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="card">
          <h2>Crie sua meta</h2>
          <p>Guardar R$ 500, comprar um tênis, viajar — você escolhe.</p>
        </div>
        <div className="card">
          <h2>Complete missões</h2>
          <p>Guardar R$ 20, 3 dias sem delivery, usar cupons dos parceiros.</p>
        </div>
        <div className="card">
          <h2>Ganhe recompensas</h2>
          <p>Troque pontos por benefícios reais. Simples assim.</p>
        </div>
      </div>
    </main>
  );
}
