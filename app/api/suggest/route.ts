import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOrCreateUserId } from "@/lib/user";
import { ARCHETYPES } from "@/data/archetypes";

export async function POST(req: NextRequest) {
  const uid = await getOrCreateUserId();
  const userCards = await prisma.collectionCard.findMany({
    where: { userId: uid },
    include: { card: true }
  });
  const ownedNames = new Set(userCards.map(uc => uc.card.name.toLowerCase()));

  const suggestions = ARCHETYPES.map(t => {
    const ownedCore = t.requiredCore.filter(n => ownedNames.has(n.toLowerCase()));
    const score = ownedCore.length / t.requiredCore.length;
    if (score < 0.7) return null;

    // Flex: pick from user's collection filtered by flexTypes (if type is missing, allow any)
    const flexPool = userCards
      .filter(uc => !t.requiredCore.some(rc => rc.toLowerCase() === uc.card.name.toLowerCase()))
      .filter(uc => !t.flexTypes.length || t.flexTypes.includes(uc.card.type ?? "Any"))
      .slice(0, t.flexCount)
      .map(uc => ({ name: uc.card.name, count: Math.min(uc.count, 4) }));

    const missingCore = t.requiredCore.filter(n => !ownedNames.has(n.toLowerCase()));

    return {
      archetype: t.name,
      score: Number(score.toFixed(2)),
      ownedCore,
      missingCore,
      suggestedFlex: flexPool,
      format: t.format
    };
  }).filter(Boolean).sort((a:any,b:any) => b.score - a.score);

  return NextResponse.json({ suggestions });
}
