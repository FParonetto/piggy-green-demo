async function getMissions() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/missions`, { cache: "no-store" });
  return res.json();
}

export default async function Missions() {
  const data = await getMissions();
  return (
    <div>
      <h1>Missões</h1>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {data.missions.map((m:any) => (
          <div key={m.id} className="card">
            <h2>{m.title}</h2>
            <p>Tipo: {m.type} • Pontos: {m.points}</p>
            <form action={`/api/missions/${m.id}/complete`} method="post">
              <button className="btn mt-3" type="submit">Completar</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
