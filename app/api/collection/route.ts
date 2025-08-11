import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOrCreateUserId } from "@/lib/user";
import { z } from "zod";

const Body = z.object({
  cardName: z.string().min(1),
  count: z.number().int().min(1).max(60).default(1),
});

export async function POST(req: NextRequest) {
  const uid = await getOrCreateUserId();
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { cardName, count } = parsed.data;
  const card = await prisma.card.upsert({
    where: { name: cardName },
    create: { name: cardName },
    update: {}
  });
  const col = await prisma.collectionCard.upsert({
    where: { userId_cardId: { userId: uid, cardId: card.id } },
    create: { userId: uid, cardId: card.id, count },
    update: { count }
  });
  return NextResponse.json({ ok: true, collectionCard: col, card });
}

export async function GET() {
  const uid = await getOrCreateUserId();
  const items = await prisma.collectionCard.findMany({
    where: { userId: uid },
    include: { card: true },
    orderBy: { card: { name: "asc" } }
  });
  return NextResponse.json(items);
}
