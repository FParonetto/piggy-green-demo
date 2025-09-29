import { NextResponse } from "next/server";

export const missions = [
  { id: "m1", title: "Economize R$ 20 esta semana", type: "SAVING", points: 50 },
  { id: "m2", title: "3 dias sem pedir delivery", type: "NO_SPEND", points: 75 },
  { id: "m3", title: "Usar cupom de um parceiro", type: "PARTNER_ACTION", points: 100 },
];

export async function GET() {
  return NextResponse.json({ missions });
}
