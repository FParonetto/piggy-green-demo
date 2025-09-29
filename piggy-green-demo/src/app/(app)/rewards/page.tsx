async function getRewards() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/rewards`, { cache: "no-store" });
  return res.json();
}

export default async function Rewards() {
  const data = await getRewards();
  return (
    <div>
      <h1>Recompensas</h1>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {data.rewards.map((r:any) => (
          <div key={r.id} className="card">
            <h2>{r.title}</h2>
            <p>Custo: {r.costPoints} pontos</p>
            <form action={`/api/rewards/${r.id}/redeem`} method="post">
              <button className="btn mt-3" type="submit">Resgatar</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
