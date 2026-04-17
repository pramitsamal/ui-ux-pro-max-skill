import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getPrivyClient } from "@/lib/privy";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const authHeader = req.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 401 });
  }

  const privy = getPrivyClient();

  let claims;
  try {
    claims = await privy.verifyAuthToken(token);
  } catch {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  const privyUser = await privy.getUserById(claims.userId);

  const email =
    privyUser.email?.address ??
    privyUser.google?.email ??
    null;
  const walletAddress = privyUser.wallet?.address ?? null;

  const user = await prisma.user.upsert({
    where: { privyId: privyUser.id },
    update: {
      email: email ?? undefined,
      walletAddress: walletAddress ?? undefined,
    },
    create: {
      privyId: privyUser.id,
      email: email ?? undefined,
      walletAddress: walletAddress ?? undefined,
      coinBalance: 0,
    },
    select: {
      id: true,
      email: true,
      walletAddress: true,
      coinBalance: true,
      createdAt: true,
    },
  });

  return NextResponse.json(user);
}
