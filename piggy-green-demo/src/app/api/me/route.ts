import { NextResponse } from "next/server";

let state = {
  balance: 250,
  goal: { title: "Guardar para viagem", progress: 150, targetAmount: 500 },
};

export async function GET() {
  return NextResponse.json({ id: "demo-user", name: "Filipe", wallet: { balance: state.balance }, goal: state.goal });
}
