import { NextRequest, NextResponse } from "next/server";
import { rewards } from "../../route";

let balance = 250;

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const reward = rewards.find(r => r.id === params.id);
  if (!reward) return NextResponse.json({ error: { code: "NOT_FOUND" } }, { status: 404 });
  if (balance < reward.costPoints) {
    return NextResponse.json({ error: { code: "INSUFFICIENT_POINTS" } }, { status: 400 });
  }
  balance -= reward.costPoints;
  return NextResponse.redirect(new URL("/rewards", req.url), { status: 303 });
}
