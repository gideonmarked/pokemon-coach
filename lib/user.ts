import { cookies } from "next/headers";
import { prisma } from "./db";
import { randomUUID } from "crypto";

const COOKIE_NAME = process.env.APP_COOKIE_NAME || "pds_uid";

export async function getOrCreateUserId() {
  const store = await cookies();
  let uid = store.get(COOKIE_NAME)?.value;
  if (!uid) {
    uid = randomUUID();
    store.set(COOKIE_NAME, uid, { httpOnly: false, sameSite: "lax", path: "/" });
    await prisma.user.create({ data: { id: uid } });
  } else {
    // Ensure exists
    const exists = await prisma.user.findUnique({ where: { id: uid } });
    if (!exists) {
      await prisma.user.create({ data: { id: uid } });
    }
  }
  return uid;
}
