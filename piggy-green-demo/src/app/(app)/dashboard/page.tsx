async function getMe() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/me`, { cache: "no-store" });
  return res.json();
}

export default async function Dashboard() {
  const me = await getMe();
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card md:col-span-2">
        <h1>Dashboard</h1>
        <p>Olá, {me.name}! Seu PiggyPoints: <b>{me.wallet.balance}</b></p>
        <div className="mt-4">
          <h2>Meta atual</h2>
          <p><b>{me.goal.title}</b> • Progresso: R$ {me.goal.progress} / R$ {me.goal.targetAmount}</p>
        </div>
      </div>
      <div className="card">
        <h2>Atalhos</h2>
        <ul className="list-disc ml-6">
          <li><a href="/missions">Completar missão</a></li>
          <li><a href="/rewards">Resgatar recompensa</a></li>
        </ul>
      </div>
    </div>
  );
}
