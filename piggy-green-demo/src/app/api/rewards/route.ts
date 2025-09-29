import { NextResponse } from "next/server";

export const rewards = [
  { id: "r1", title: "Cupom iFood R$10", costPoints: 200 },
  { id: "r2", title: "Gift Card Spotify R$20", costPoints: 400 },
];

export async function GET() {
  return NextResponse.json({ rewards });
}
