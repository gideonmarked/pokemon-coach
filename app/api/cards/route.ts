import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const Body = z.object({
  name: z.string().min(1),
  type: z.string().optional(),
  subtype: z.string().optional(),
  imageUrl: z.string().url().optional(),
});

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { name, type, subtype, imageUrl } = parsed.data;
  const card = await prisma.card.upsert({
    where: { name },
    create: { name, type, subtype, imageUrl },
    update: { type, subtype, imageUrl }
  });
  return NextResponse.json(card);
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  if (!q) {
    const latest = await prisma.card.findMany({ take: 20, orderBy: { createdAt: "desc" } });
    return NextResponse.json(latest);
  }
  const cards = await prisma.card.findMany({
    where: { name: { contains: q, mode: "insensitive" } },
    take: 20
  });
  return NextResponse.json(cards);
}
