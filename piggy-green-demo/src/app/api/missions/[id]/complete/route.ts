import { NextRequest, NextResponse } from "next/server";
import { missions } from "../../route";

let balance = 250;

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const mission = missions.find(m => m.id === params.id);
  if (!mission) return NextResponse.json({ error: { code: "NOT_FOUND" } }, { status: 404 });
  balance += mission.points;
  return NextResponse.redirect(new URL("/missions", req.url), { status: 303 });
}
